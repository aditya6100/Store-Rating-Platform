import { UserRole } from '@prisma/client';
import { Exclude, Expose } from 'class-transformer';

@Exclude() // Exclude all properties by default
export class UserDto {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  email: string;

  @Expose()
  address: string;

  @Expose()
  role: UserRole;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  // passwordHash is excluded by default because of @Exclude() on the class
  // If you wanted to expose it, you would add @Expose() above it.
}
