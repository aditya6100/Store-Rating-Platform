import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class RatingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, createRatingDto: CreateRatingDto) {
    const { storeId, rating } = createRatingDto;

    // Check if store exists
    const storeExists = await this.prisma.store.count({
      where: { id: storeId },
    });
    if (!storeExists) {
      throw new NotFoundException(`Store with ID "${storeId}" not found.`);
    }

    try {
      const newRating = await this.prisma.rating.create({
        data: {
          userId,
          storeId,
          rating,
        },
      });
      return newRating;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2002' &&
        (error.meta?.target as string[])?.includes('userId') &&
        (error.meta?.target as string[])?.includes('storeId')
      ) {
        throw new ConflictException(
          'You have already submitted a rating for this store. Please update your existing rating.',
        );
      }
      throw error;
    }
  }

  async findAllByStore(storeId: string) {
    const storeExists = await this.prisma.store.count({
      where: { id: storeId },
    });
    if (!storeExists) {
      throw new NotFoundException(`Store with ID "${storeId}" not found.`);
    }
    return this.prisma.rating.findMany({
      where: { storeId },
      include: {
        user: {
          select: { id: true, name: true, email: true }, // Select specific user fields
        },
      },
    });
  }

  async findAllByUser(userId: string) {
    const userExists = await this.prisma.user.count({ where: { id: userId } });
    if (!userExists) {
      throw new NotFoundException(`User with ID "${userId}" not found.`);
    }
    return this.prisma.rating.findMany({
      where: { userId },
      include: {
        store: {
          select: { id: true, name: true, address: true }, // Select specific store fields
        },
      },
    });
  }

  async findOne(id: string) {
    const rating = await this.prisma.rating.findUnique({ where: { id } });
    if (!rating) {
      throw new NotFoundException(`Rating with ID "${id}" not found.`);
    }
    return rating;
  }

  async update(id: string, userId: string, updateRatingDto: UpdateRatingDto) {
    // Ensure the rating belongs to the user trying to update it
    const existingRating = await this.prisma.rating.findUnique({
      where: { id },
    });
    if (!existingRating) {
      throw new NotFoundException(`Rating with ID "${id}" not found.`);
    }
    if (existingRating.userId !== userId) {
      throw new BadRequestException(
        'You are not authorized to update this rating.',
      );
    }

    try {
      const updatedRating = await this.prisma.rating.update({
        where: { id },
        data: updateRatingDto,
      });
      return updatedRating;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Rating with ID "${id}" not found.`);
      }
      throw error;
    }
  }

  async remove(id: string, userId: string) {
    const existingRating = await this.prisma.rating.findUnique({
      where: { id },
    });
    if (!existingRating) {
      throw new NotFoundException(`Rating with ID "${id}" not found.`);
    }
    if (existingRating.userId !== userId) {
      throw new BadRequestException(
        'You are not authorized to delete this rating.',
      );
    }

    try {
      const deletedRating = await this.prisma.rating.delete({ where: { id } });
      return deletedRating;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Rating with ID "${id}" not found.`);
      }
      throw error;
    }
  }
}
