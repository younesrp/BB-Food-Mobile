import { IsString, IsBoolean, IsOptional, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class QueryRestaurantsDto {
  @ApiPropertyOptional() @IsString() @IsOptional() search?: string;
  @ApiPropertyOptional() @IsString() @IsOptional() city?: string;
  @ApiPropertyOptional() @IsBoolean() @IsOptional() @Type(() => Boolean) isOpen?: boolean;
  @ApiPropertyOptional() @IsInt() @Min(1) @IsOptional() @Type(() => Number) page?: number;
  @ApiPropertyOptional() @IsInt() @Min(1) @IsOptional() @Type(() => Number) limit?: number;
}
