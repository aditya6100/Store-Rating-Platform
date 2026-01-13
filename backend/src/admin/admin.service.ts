import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getDashboardStats() {
    const totalUsers = await this.prisma.user.count();
    const totalStores = await this.prisma.store.count();
    const totalRatings = await this.prisma.rating.count();

    return {
      totalUsers,
      totalStores,
      totalRatings,
    };
  }
}
