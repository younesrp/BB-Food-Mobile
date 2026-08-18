import { IsEnum, IsOptional, IsString, IsNumber } from 'class-validator';
import { OrderStatus } from '@prisma/client';

export class UpdateOrderStatusDto {
  @IsEnum(OrderStatus) status!: OrderStatus;
  @IsString() @IsOptional() note?: string;
  @IsNumber() @IsOptional() etaMinutes?: number;
}
