import { IsEnum, IsInt, IsOptional, IsString, MaxLength, Min, MinLength } from "class-validator";
import { SalonPaymentMethod } from "@prisma/client";

export class CreateSalonExpenseDto {
  @IsString() @MinLength(2) @MaxLength(120) description!: string;
  @IsString() @MinLength(2) @MaxLength(40) category!: string;
  @IsInt() @Min(1) amountPaise!: number;
  @IsOptional() @IsEnum(SalonPaymentMethod) paymentMethod?: SalonPaymentMethod;
  @IsOptional() @IsString() @MaxLength(40) incurredAt?: string;
}
