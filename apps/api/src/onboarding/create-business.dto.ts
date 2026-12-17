import { BusinessType } from "@prisma/client";
import { IsEnum, IsString, Length, Matches } from "class-validator";

export class CreateBusinessDto {
  @IsString()
  @Length(2, 100)
  @Matches(/\S/, { message: "Business name must not be blank." })
  name!: string;

  @IsEnum(BusinessType)
  businessType!: BusinessType;
}
