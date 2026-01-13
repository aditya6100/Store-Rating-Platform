import { IsEmail, IsString, MaxLength, IsOptional } from 'class-validator';

export class UpdateStoreDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Must be a valid email address.' })
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(400, { message: 'Address cannot exceed 400 characters.' })
  address?: string;

  @IsOptional()
  @IsString()
  ownerId?: string; // The ID of the User who owns this store (must be a Store Owner role)
}
