import {
  Injectable,
  NotFoundException,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';
import { FindAllStoresDto } from './dto/find-all-stores.dto';
import { UserRole, Prisma } from '@prisma/client'; // Import Prisma
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class StoresService {
  constructor(private prisma: PrismaService) {}

  async create(createStoreDto: CreateStoreDto) {
    const { ownerEmail, ...restOfStoreDto } = createStoreDto; // Destructure ownerEmail

    // Find the owner user by email
    const owner = await this.prisma.user.findUnique({ where: { email: ownerEmail } });
    if (!owner) {
      throw new NotFoundException(`User with email "${ownerEmail}" not found.`);
    }
    if (owner.role !== UserRole.STORE_OWNER) {
      throw new BadRequestException(
        `User with email "${ownerEmail}" is not a Store Owner.`,
      );
    }

    try {
      const store = await this.prisma.store.create({
        data: {
          ...restOfStoreDto, // Spread rest of the DTO data
          ownerId: owner.id, // Use the resolved owner.id
        },
      });
      return store;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        if ((error.meta?.target as string[])?.includes('name')) {
          throw new BadRequestException('Store with this name already exists.');
        }
        if ((error.meta?.target as string[])?.includes('email')) {
          throw new BadRequestException(
            'Store with this email already exists.',
          );
        }
      }
      throw error;
    }
  }

  async findAll(query: FindAllStoresDto, currentUserId: string) {
    const limit = query.limit ? parseInt(query.limit, 10) : undefined;
    const offset = query.offset ? parseInt(query.offset, 10) : undefined;

    const where = {
      name: query.name
        ? { contains: query.name, mode: Prisma.QueryMode.insensitive }
        : undefined,
      address: query.address
        ? { contains: query.address, mode: Prisma.QueryMode.insensitive }
        : undefined,
      owner: query.ownerEmail // Add ownerEmail filter here
        ? { email: { contains: query.ownerEmail, mode: Prisma.QueryMode.insensitive } }
        : undefined,
    };

    const [stores, totalCount] = await this.prisma.$transaction([
      this.prisma.store.findMany({
        where,
        orderBy: query.sortBy
          ? { [query.sortBy]: query.sortOrder || 'asc' }
          : undefined,
        take: limit,
        skip: offset,
        include: {
          ratings: true, // Include ratings to calculate average and find user's rating
          owner: { // Include owner to get owner's email
            select: { email: true }
          }
        },
      }),
      this.prisma.store.count({ where }),
    ]);

    const processedStores = stores.map((store) => {
      const overallRating = this.calculateAverageRating(store.ratings);
      const userRating = store.ratings.find((r) => r.userId === currentUserId); // Find the rating object
      const userSubmittedRating = userRating?.rating || null;
      const userRatingId = userRating?.id || null; // Extract the ID

      const { ratings, owner, ...storeData } = store; // Destructure owner here
      const ownerEmail = owner?.email; // Get owner's email

      return {
        ...storeData,
        overallRating,
        userSubmittedRating,
        userRatingId, // Add userRatingId to the returned object
        ownerEmail // Add ownerEmail to the returned object
      };
    });

    return { stores: processedStores, totalCount };
  }

  async findOne(id: string, userId: string) {
    const store = await this.prisma.store.findUnique({
      where: { id },
      include: {
        ratings: true, // Include ratings to calculate average and find user's rating
      },
    });
    if (!store) {
      throw new NotFoundException(`Store with ID "${id}" not found.`);
    }

    const overallRating = this.calculateAverageRating(store.ratings);
    const userRating = store.ratings.find((r) => r.userId === userId); // Find the rating object
    const userSubmittedRating = userRating?.rating || null;
    const userRatingId = userRating?.id || null; // Extract the ID

    const { ratings, ...storeData } = store;

    return {
      ...storeData,
      overallRating,
      userSubmittedRating,
      userRatingId, // Add userRatingId to the returned object
    };
  }

  async update(id: string, updateStoreDto: UpdateStoreDto, userId: string) {
    // Optional: Add logic to check if the `userId` is the owner or an admin
    const existingStore = await this.prisma.store.findUnique({ where: { id } });
    if (!existingStore) {
      throw new NotFoundException(`Store with ID "${id}" not found.`);
    }

    // Only allow owner or admin to update
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException(); // Should not happen if guard is working
    }
    if (
      user.role !== UserRole.SYSTEM_ADMIN &&
      existingStore.ownerId !== userId
    ) {
      throw new UnauthorizedException(
        `You are not authorized to update this store.`,
      );
    }

    try {
      const store = await this.prisma.store.update({
        where: { id },
        data: updateStoreDto,
      });
      return store;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Store with ID "${id}" not found.`);
      } else if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        if ((error.meta?.target as string[])?.includes('name')) {
          throw new BadRequestException('Store with this name already exists.');
        }
        if ((error.meta?.target as string[])?.includes('email')) {
          throw new BadRequestException(
            'Store with this email already exists.',
          );
        }
      }
      throw error;
    }
  }

  async remove(id: string, userId: string) {
    const existingStore = await this.prisma.store.findUnique({ where: { id } });
    if (!existingStore) {
      throw new NotFoundException(`Store with ID "${id}" not found.`);
    }

    // Only allow owner or admin to delete
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException();
    }
    if (
      user.role !== UserRole.SYSTEM_ADMIN &&
      existingStore.ownerId !== userId
    ) {
      throw new UnauthorizedException(
        `You are not authorized to delete this store.`,
      );
    }

    try {
      const store = await this.prisma.store.delete({ where: { id } });
      return store;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Store with ID "${id}" not found.`);
      }
      throw error;
    }
  }

  // Helper to calculate average rating
  calculateAverageRating(ratings: { rating: number }[]): number {
    if (!ratings || ratings.length === 0) {
      return 0;
    }
    const totalRating = ratings.reduce(
      (sum, current) => sum + current.rating,
      0,
    );
    return parseFloat((totalRating / ratings.length).toFixed(2));
  }

  async getOwnerDashboard(userId: string) {
    const stores = await this.prisma.store.findMany({
      where: { ownerId: userId },
      include: {
        ratings: {
          include: {
            user: {
              select: { id: true, name: true, email: true },
            },
          },
        },
      },
    });



    return stores.map((store) => {
      const averageRating = this.calculateAverageRating(store.ratings);
      const usersWhoRated = store.ratings.map((rating) => ({
        ...rating.user,
        rating: rating.rating,
        comment: rating.comment,
        ratedAt: rating.createdAt,
      }));

      return {
        storeId: store.id,
        storeName: store.name,
        averageRating,
        usersWhoRated,
      };
    });
  }
}
