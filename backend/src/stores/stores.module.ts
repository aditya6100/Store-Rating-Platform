import { Module } from '@nestjs/common';
import { StoresService } from './stores.service';
import { StoresController } from './stores.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PrismaService } from 'src/prisma/prisma.service'; // Import PrismaService
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt'; // Required if JwtAuthGuard is used directly or implicitly

@Module({
  imports: [PrismaModule, PassportModule, JwtModule],
  providers: [StoresService, PrismaService], // Add PrismaService here as well
  controllers: [StoresController],
  exports: [StoresService], // Export StoresService if it needs to be used by other modules
})
export class StoresModule {}
