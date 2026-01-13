import {
  IsString,
  MinLength,
  MaxLength,
  IsOptional,
  Matches,
  IsEnum,
  IsEmail,
} from 'class-validator';
import { UserRole } from '@prisma/client';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @MinLength(20, { message: 'Name must be at least 20 characters long.' })
  @MaxLength(60, { message: 'Name cannot exceed 60 characters.' })
  name?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Must be a valid email address.' })
  email?: string;

  @IsOptional()
  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters long.' })
  @MaxLength(16, { message: 'Password cannot exceed 16 characters.' })
  @Matches(/(?=.*[A-Z])(?=.*[!@#$%^&*])/, {
    message:
      'Password must include at least one uppercase letter and one special character.',
  })
  password?: string; // This would typically be handled by a separate change-password endpoint

  @IsOptional()
  @IsString()
  @MaxLength(400, { message: 'Address cannot exceed 400 characters.' })
  address?: string;

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole; // Only admin can update role
}
