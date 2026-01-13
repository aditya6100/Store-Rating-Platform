import { Module } from '@nestjs/common';
import { RatingsService } from './ratings.service';
import { RatingsController } from './ratings.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PrismaService } from 'src/prisma/prisma.service'; // Import PrismaService
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt'; // Required if JwtAuthGuard is used directly or implicitly

@Module({
  imports: [PrismaModule, PassportModule, JwtModule],
  providers: [RatingsService, PrismaService], // Add PrismaService here as well
  controllers: [RatingsController],
  exports: [RatingsService], // Export RatingsService if it needs to be used by other modules
})
export class RatingsModule {}
