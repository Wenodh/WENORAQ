import { IsEnum, IsString, Length, Matches } from "class-validator";

export enum BusinessTypeInput {
  ACCOMMODATION = "ACCOMMODATION",
  BARBER_SHOP = "BARBER_SHOP",
}

export class CreateBusinessDto {
  @IsString()
  @Length(2, 100)
  @Matches(/\\S/, { message: "Business name must not be blank." })
  name!: string;

  @IsEnum(BusinessTypeInput)
  businessType!: BusinessTypeInput;
}
