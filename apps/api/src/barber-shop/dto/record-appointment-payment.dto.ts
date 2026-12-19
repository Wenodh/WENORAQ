import { IsEnum } from "class-validator";
import { SalonPaymentMethod } from "@prisma/client";

export class RecordAppointmentPaymentDto {
  @IsEnum(SalonPaymentMethod)
  paymentMethod!: SalonPaymentMethod;
}
