import { IsInt, Min, Max, IsUUID } from 'class-validator';

export class CreateRatingDto {
  @IsUUID()
  storeId: string;

  @IsInt()
  @Min(1, { message: 'Rating must be at least 1.' })
  @Max(5, { message: 'Rating cannot exceed 5.' })
  rating: number;
}
