import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { PrismaModule } from "../prisma/prisma.module";
import { TenancyController } from "./tenancy.controller";
import { TenancyService } from "./tenancy.service";
import { TenantContextGuard } from "./tenant-context.guard";

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [TenancyController],
  providers: [TenantContextGuard, TenancyService],
  exports: [TenantContextGuard, TenancyService],
})
export class TenancyModule {}
