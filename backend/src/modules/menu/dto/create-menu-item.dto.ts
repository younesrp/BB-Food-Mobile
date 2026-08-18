import {
  IsString, IsNumber, IsOptional, IsBoolean,
  IsArray, Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMenuItemDto {
  @ApiProperty() @IsString() categoryId!: string;
  @ApiProperty() @IsString() name!: string;
  @ApiProperty() @IsString() slug!: string;
  @ApiPropertyOptional() @IsString() @IsOptional() description?: string;
  @ApiProperty() @IsNumber() @Min(0) price!: number;
  @ApiPropertyOptional() @IsString() @IsOptional() imageUrl?: string;
  @ApiPropertyOptional() @IsBoolean() @IsOptional() isHalal?: boolean;
  @ApiPropertyOptional() @IsBoolean() @IsOptional() isVegetarian?: boolean;
  @ApiPropertyOptional() @IsArray() @IsOptional() allergens?: string[];
  @ApiPropertyOptional() @IsNumber() @Min(0) @IsOptional() calories?: number;
}
