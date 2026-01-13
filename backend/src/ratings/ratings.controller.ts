import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { RatingsService } from './ratings.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';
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
@Controller('ratings')
export class RatingsController {
  constructor(private readonly ratingsService: RatingsService) {}

  @Post()
  @Roles(UserRole.NORMAL_USER) // Only Normal Users can create ratings
  @HttpCode(HttpStatus.CREATED)
  create(
    @Req() req: RequestWithAuthenticatedUser,
    @Body() createRatingDto: CreateRatingDto,
  ) {
    // req.user.id is the ID of the authenticated user
    return this.ratingsService.create(req.user.id, createRatingDto);
  }

  @Get('store/:storeId')
  // All authenticated users can view ratings for a store
  findAllByStore(@Param('storeId') storeId: string) {
    return this.ratingsService.findAllByStore(storeId);
  }

  @Get('user/:userId')
  @Roles(UserRole.SYSTEM_ADMIN) // Only Admin can view all ratings by a specific user
  findAllByUser(@Param('userId') userId: string) {
    return this.ratingsService.findAllByUser(userId);
  }

  @Get(':id')
  // All authenticated users can view a specific rating
  findOne(@Param('id') id: string) {
    return this.ratingsService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.NORMAL_USER) // Only Normal Users can update their own ratings
  update(
    @Param('id') id: string,
    @Req() req: RequestWithAuthenticatedUser,
    @Body() updateRatingDto: UpdateRatingDto,
  ) {
    // req.user.id is the ID of the authenticated user
    return this.ratingsService.update(id, req.user.id, updateRatingDto);
  }

  @Delete(':id')
  @Roles(UserRole.NORMAL_USER, UserRole.SYSTEM_ADMIN) // Normal Users can delete their own, Admin can delete any
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string, @Req() req: RequestWithAuthenticatedUser) {
    // req.user.id is the ID of the authenticated user
    return this.ratingsService.remove(id, req.user.id);
  }
}
