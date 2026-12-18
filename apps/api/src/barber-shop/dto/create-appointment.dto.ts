import { IsISO8601, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateAppointmentDto {
  @IsString() @MinLength(1) @MaxLength(128)
  serviceId!: string;

  @IsString() @MinLength(1) @MaxLength(128)
  staffId!: string;

  @IsString() @MinLength(2) @MaxLength(120)
  customerName!: string;

  @IsString() @MinLength(7) @MaxLength(20)
  customerPhone!: string;

  @IsISO8601()
  startsAt!: string;

  @IsOptional() @IsString() @MaxLength(500)
  customerNote?: string;
}
