import { Expose } from 'class-transformer';

export class RatingDto {
  @Expose()
  id: string;

  @Expose()
  userId: string;

  @Expose()
  storeId: string;

  @Expose()
  rating: number;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}
