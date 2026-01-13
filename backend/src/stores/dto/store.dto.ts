import { Exclude, Expose } from 'class-transformer';

@Exclude() // Exclude all properties by default
export class StoreDto {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  email: string;

  @Expose()
  address: string;

  @Expose()
  ownerId: string;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  // Add relations if needed
  // @Expose()
  // owner?: UserDto; // Assuming UserDto is defined
  // @Expose()
  // averageRating?: number; // Calculated on the fly or through a view
}
