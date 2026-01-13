import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PrismaService } from 'src/prisma/prisma.service'; // Import PrismaService
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt'; // Required if JwtAuthGuard is used directly or implicitly

@Module({
  imports: [PrismaModule, PassportModule, JwtModule],
  providers: [UsersService, PrismaService], // Add PrismaService here as well
  controllers: [UsersController],
  exports: [UsersService], // Export UsersService if it needs to be used by other modules
})
export class UsersModule {}
