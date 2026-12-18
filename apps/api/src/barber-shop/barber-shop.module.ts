import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { AuthorizationModule } from "../authorization/authorization.module";
import { PrismaModule } from "../prisma/prisma.module";
import { TenancyModule } from "../tenancy/tenancy.module";
import { BarberShopController } from "./barber-shop.controller";
import { BarberShopService } from "./barber-shop.service";

@Module({
  imports: [AuthModule, AuthorizationModule, PrismaModule, TenancyModule],
  controllers: [BarberShopController],
  providers: [BarberShopService],
})
export class BarberShopModule {}
