import { User } from '@prisma/client';

export type AuthenticatedUser = Omit<User, 'passwordHash'>;

export type RefreshTokenPayload = {
  sub: string;
  email: string;
  role: string;
  refreshToken: string;
};

export type JwtPayload = Omit<RefreshTokenPayload, 'refreshToken'>;
