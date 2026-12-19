import { Type } from "class-transformer";
import { ArrayMaxSize, ArrayMinSize, IsArray, IsEnum, IsInt, IsOptional, IsString, Max, MaxLength, Min, MinLength, ValidateNested } from "class-validator";
import { SalonPaymentMethod } from "@prisma/client";

class WalkInSaleItemDto {
  @IsString() @MinLength(1) @MaxLength(128) serviceId!: string;
  @IsInt() @Min(1) @Max(20) quantity!: number;
  @IsOptional() @IsString() @MaxLength(128) staffId?: string;
}

export class CreateWalkInSaleDto {
  @IsOptional() @IsString() @MinLength(2) @MaxLength(120) customerName?: string;
  @IsOptional() @IsString() @MinLength(7) @MaxLength(20) customerPhone?: string;
  @IsEnum(SalonPaymentMethod) paymentMethod!: SalonPaymentMethod;
  @IsArray() @ArrayMinSize(1) @ArrayMaxSize(20) @ValidateNested({ each: true }) @Type(() => WalkInSaleItemDto)
  items!: WalkInSaleItemDto[];
}
