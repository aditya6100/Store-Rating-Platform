import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  Req,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { StoresService } from './stores.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';
import { FindAllStoresDto } from './dto/find-all-stores.dto'; // Add this import
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from '@prisma/client';
import { Request } from 'express';
import { AuthenticatedUser } from 'src/auth/types/auth.types';

interface RequestWithAuthenticatedUser extends Request {
  user: AuthenticatedUser;
}

@UseGuards(JwtAuthGuard, RolesGuard) // Protect all routes in this controller
@Controller('stores')
export class StoresController {
  constructor(private readonly storesService: StoresService) {}

  @Post()
  @Roles(UserRole.SYSTEM_ADMIN) // Only System Admin can create stores
  create(@Body() createStoreDto: CreateStoreDto) {
    return this.storesService.create(createStoreDto);
  }

  @Get()
  // All authenticated users can view stores
  async findAll(
    @Query() query: FindAllStoresDto,
    @Req() req: RequestWithAuthenticatedUser,
    @Res() res: Response,
  ) {
    const { stores, totalCount } = await this.storesService.findAll(
      query,
      req.user.id,
    );
    res.setHeader('X-Total-Count', totalCount);
    res.setHeader('Access-Control-Expose-Headers', 'X-Total-Count');
    res.json(stores);
  }

  @Get(':id')
  // All authenticated users can view a specific store
  findOne(@Param('id') id: string, @Req() req: RequestWithAuthenticatedUser) {
    return this.storesService.findOne(id, req.user.id);
  }

  @Patch(':id')
  @Roles(UserRole.SYSTEM_ADMIN, UserRole.STORE_OWNER) // System Admin or Store Owner can update
  update(
    @Param('id') id: string,
    @Body() updateStoreDto: UpdateStoreDto,
    @Req() req: RequestWithAuthenticatedUser,
  ) {
    // The service layer will handle whether the user is authorized to update this specific store
    return this.storesService.update(id, updateStoreDto, req.user.id);
  }

  @Delete(':id')
  @Roles(UserRole.SYSTEM_ADMIN, UserRole.STORE_OWNER) // System Admin or Store Owner can delete
  remove(@Param('id') id: string, @Req() req: RequestWithAuthenticatedUser) {
    // The service layer will handle whether the user is authorized to delete this specific store
    return this.storesService.remove(id, req.user.id);
  }

  @Get('me/dashboard')
  @Roles(UserRole.STORE_OWNER)
  getOwnerDashboard(@Req() req: RequestWithAuthenticatedUser) {
    return this.storesService.getOwnerDashboard(req.user.id);
  }
}
