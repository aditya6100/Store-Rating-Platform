import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  UseInterceptors,
  Query,
  Res,
  Req,
  BadRequestException,
  ClassSerializerInterceptor,
} from '@nestjs/common';
import type { Response } from 'express';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from '@prisma/client';
import { ExcludePasswordInterceptor } from './interceptors/exclude-password.interceptor';
import { UserDto } from './dto/user.dto';
import { Request } from 'express';
import { AuthenticatedUser } from 'src/auth/types/auth.types';
import { FindAllUsersDto } from './dto/find-all-users.dto';

interface RequestWithAuthenticatedUser extends Request {
  user: AuthenticatedUser;
}

@UseGuards(JwtAuthGuard, RolesGuard)
@UseInterceptors(ClassSerializerInterceptor, ExcludePasswordInterceptor)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Roles(UserRole.SYSTEM_ADMIN)
  async create(@Body() createUserDto: CreateUserDto): Promise<UserDto> {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @Roles(UserRole.SYSTEM_ADMIN)
  async findAll(@Query() query: FindAllUsersDto, @Res() res: Response) {
    const { users, totalCount } = await this.usersService.findAll(query);
    res.setHeader('X-Total-Count', totalCount);
    res.setHeader('Access-Control-Expose-Headers', 'X-Total-Count');
    res.json(users);
  }

  @Get(':id')
  @Roles(UserRole.SYSTEM_ADMIN)
  async findOne(@Param('id') id: string): Promise<UserDto> {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.SYSTEM_ADMIN)
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<UserDto> {
    return this.usersService.update(id, updateUserDto);
  }

  @Patch('me/profile')
  @UseGuards(JwtAuthGuard)
  async updateOwnProfile(
    @Req() req: RequestWithAuthenticatedUser,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<UserDto> {
    const userId = req.user.id;
    if (updateUserDto.role || updateUserDto.password) {
      throw new BadRequestException(
        'Cannot update role or password via this endpoint.',
      );
    }
    return this.usersService.update(userId, updateUserDto);
  }

  @Patch('me/password')
  @UseGuards(JwtAuthGuard)
  async updateOwnPassword(
    @Req() req: RequestWithAuthenticatedUser,
    @Body('newPassword') newPassword: string,
  ): Promise<{ message: string }> {
    const userId = req.user.id;
    if (
      !newPassword ||
      newPassword.length < 8 ||
      newPassword.length > 16 ||
      !/(?=.*[A-Z])(?=.*[!@#$%^&*])/.test(newPassword)
    ) {
      throw new BadRequestException(
        'Password must be 8-16 characters, include one uppercase, and one special character.',
      );
    }
    return this.usersService.updatePassword(userId, newPassword);
  }

  @Delete(':id')
  @Roles(UserRole.SYSTEM_ADMIN)
  async remove(@Param('id') id: string): Promise<UserDto> {
    return this.usersService.remove(id);
  }
}
