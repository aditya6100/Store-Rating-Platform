import { IsEmail, IsString, MaxLength } from 'class-validator';

export class CreateStoreDto {
  @IsString()
  name: string;

  @IsEmail({}, { message: 'Must be a valid email address.' })
  email: string;

  @IsString()
  @MaxLength(400, { message: 'Address cannot exceed 400 characters.' })
  address: string;

  @IsEmail({}, { message: 'Must be a valid email address.' })
  ownerEmail: string;
}
