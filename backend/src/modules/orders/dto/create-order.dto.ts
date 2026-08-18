import {
  IsString, IsEnum, IsArray, IsOptional,
  ValidateNested, IsNumber, Min, IsInt,
} from 'class-validator';
import { Type } from 'class-transformer';
import { OrderType } from '@prisma/client';

class OrderItemDto {
  @IsString() menuItemId!: string;
  @IsInt() @Min(1) quantity!: number;
  @IsNumber() @Min(0) @IsOptional() supplementsPrice?: number;
  @IsOptional() supplements?: Record<string, unknown>;
  @IsString() @IsOptional() notes?: string;
}

export class CreateOrderDto {
  @IsString() restaurantId!: string;
  @IsEnum(OrderType) type!: OrderType;
  @IsString() @IsOptional() tableNumber?: string;
  @IsOptional() deliveryAddress?: Record<string, unknown>;
  @IsString() @IsOptional() notes?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items!: OrderItemDto[];
}
