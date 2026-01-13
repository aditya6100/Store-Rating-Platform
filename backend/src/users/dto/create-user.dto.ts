import {
  IsEmail,
  IsString,
  MinLength,
  MaxLength,
  Matches,
  IsEnum,
} from 'class-validator';
import { UserRole } from '@prisma/client'; // Import UserRole enum from Prisma Client

export class CreateUserDto {
  @IsString()
  @MinLength(20, { message: 'Name must be at least 20 characters long.' })
  @MaxLength(60, { message: 'Name cannot exceed 60 characters.' })
  name: string;

  @IsEmail({}, { message: 'Must be a valid email address.' })
  email: string;

  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters long.' })
  @MaxLength(16, { message: 'Password cannot exceed 16 characters.' })
  @Matches(/(?=.*[A-Z])(?=.*[!@#$%^&*])/, {
    message:
      'Password must include at least one uppercase letter and one special character.',
  })
  password: string;

  @IsString()
  @MaxLength(400, { message: 'Address cannot exceed 400 characters.' })
  address: string;

  @IsEnum(UserRole)
  role: UserRole;
}
