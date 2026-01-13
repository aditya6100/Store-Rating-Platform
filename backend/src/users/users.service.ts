import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { FindAllUsersDto } from './dto/find-all-users.dto';
import * as bcrypt from 'bcryptjs';
import { UserRole, Prisma } from '@prisma/client'; // Import Prisma
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    const { email, password, name, address, role } = createUserDto;

    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      throw new BadRequestException('User with this email already exists.');
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await this.prisma.user.create({
      data: {
        email,
        passwordHash,
        name,
        address,
        role: role || UserRole.NORMAL_USER, // Default to NORMAL_USER if not provided
      },
    });
    return user;
  }

  async findAll(query: FindAllUsersDto) {
    const limit = query.limit ? parseInt(query.limit, 10) : undefined;
    const offset = query.offset ? parseInt(query.offset, 10) : undefined;

    const where = {
      name: query.name
        ? { contains: query.name, mode: Prisma.QueryMode.insensitive }
        : undefined,
      email: query.email
        ? { contains: query.email, mode: Prisma.QueryMode.insensitive }
        : undefined,
      address: query.address
        ? { contains: query.address, mode: Prisma.QueryMode.insensitive }
        : undefined,
      role: query.role ? query.role : undefined,
    };

    const [users, totalCount] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where,
        orderBy: query.sortBy
          ? { [query.sortBy]: query.sortOrder || 'asc' }
          : undefined,
        take: limit,
        skip: offset,
      }),
      this.prisma.user.count({ where }),
    ]);

    return { users, totalCount };
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found.`);
    }
    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const { password, ...restOfDto } = updateUserDto;
    let updateData: Prisma.UserUpdateInput = { ...restOfDto };

    if (password) {
      updateData.passwordHash = await bcrypt.hash(password, 10);
    }

    try {
      const user = await this.prisma.user.update({
        where: { id },
        data: updateData,
      });
      return user;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        // Prisma error code for record not found
        throw new NotFoundException(`User with ID "${id}" not found.`);
      } else if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2002' &&
        (error.meta?.target as string[])?.includes('email')
      ) {
        // Unique constraint violation for email
        throw new BadRequestException('User with this email already exists.');
      }
      throw error;
    }
  }

  async remove(id: string) {
    try {
      const user = await this.prisma.user.delete({ where: { id } });
      return user;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        // Prisma error code for record not found
        throw new NotFoundException(`User with ID "${id}" not found.`);
      }
      throw error;
    }
  }

  async updatePassword(id: string, newPassword: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found.`);
    }

    const passwordHash = await bcrypt.hash(newPassword, 10);
    await this.prisma.user.update({
      where: { id },
      data: { passwordHash },
    });
    return { message: 'Password updated successfully.' };
  }
}
