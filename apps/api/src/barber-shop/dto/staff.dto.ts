import { IsBoolean, IsOptional, IsString, MinLength, MaxLength } from "class-validator";

export class CreateStaffDto {
  @IsString() @MinLength(2) @MaxLength(100) displayName!: string;
  @IsOptional() @IsString() @MaxLength(30) phone?: string;
}

export class UpdateStaffDto {
  @IsOptional() @IsString() @MinLength(2) @MaxLength(100) displayName?: string;
  @IsOptional() @IsString() @MaxLength(30) phone?: string;
  @IsOptional() @IsBoolean() isActive?: boolean;
}
