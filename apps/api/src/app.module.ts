import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { BarberShopModule } from "./barber-shop/barber-shop.module";
import { AuthorizationModule } from "./authorization/authorization.module";
import { HealthModule } from "./health/health.module";
import { OnboardingModule } from "./onboarding/onboarding.module";
import { PrismaModule } from "./prisma/prisma.module";
import { TenancyModule } from "./tenancy/tenancy.module";

@Module({ imports: [PrismaModule, HealthModule, TenancyModule, AuthModule, AuthorizationModule, OnboardingModule, BarberShopModule] })
export class AppModule {}
