import {
  IsString, IsNumber, IsOptional, IsBoolean,
  IsArray, IsEmail, Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRestaurantDto {
  @ApiProperty() @IsString() name!: string;
  @ApiProperty() @IsString() slug!: string;
  @ApiPropertyOptional() @IsString() @IsOptional() description?: string;
  @ApiPropertyOptional() @IsString() @IsOptional() logoUrl?: string;
  @ApiPropertyOptional() @IsArray() @IsOptional() cuisine?: string[];
  @ApiPropertyOptional() @IsString() @IsOptional() phoneNumber?: string;
  @ApiPropertyOptional() @IsEmail() @IsOptional() email?: string;
  @ApiProperty() @IsString() street!: string;
  @ApiProperty() @IsString() city!: string;
  @ApiProperty() @IsString() postalCode!: string;
  @ApiProperty() @IsNumber() @Min(-90) latitude!: number;
  @ApiProperty() @IsNumber() @Min(-180) longitude!: number;
  @ApiPropertyOptional() @IsNumber() @Min(0) @IsOptional() deliveryFee?: number;
  @ApiPropertyOptional() @IsNumber() @Min(0) @IsOptional() minimumOrder?: number;
  @ApiPropertyOptional() @IsNumber() @Min(0) @IsOptional() estimatedTime?: number;
}
