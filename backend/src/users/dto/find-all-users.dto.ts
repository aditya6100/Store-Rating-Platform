import { IsOptional, IsString, IsEnum, IsNumberString } from 'class-validator';
import { UserRole } from '@prisma/client';
import { SortOrder } from 'src/stores/dto/find-all-stores.dto';

export class FindAllUsersDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  address?: string; // Add this line

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @IsOptional()
  @IsString()
  sortBy?: string; // Consider making this an enum of allowed fields if known

  @IsOptional()
  @IsEnum(SortOrder)
  sortOrder?: SortOrder;

  @IsOptional()
  @IsNumberString()
  limit?: string;

  @IsOptional()
  @IsNumberString()
  offset?: string;
}
