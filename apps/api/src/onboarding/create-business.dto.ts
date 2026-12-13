import { IsString, Length, Matches } from "class-validator";

export class CreateBusinessDto {
  @IsString()
  @Length(2, 100)
  @Matches(/\S/, { message: "Business name must not be blank." })
  name!: string;
}
