import { IsString, IsNumber, IsOptional } from 'class-validator';

export class LocationUpdateDto {
  @IsString()
  orderId: string;

  @IsNumber()
  latitude: number;

  @IsNumber()
  longitude: number;

  @IsNumber()
  @IsOptional()
  heading?: number;
}

export class JoinOrderDto {
  @IsString()
  orderId: string;
}
