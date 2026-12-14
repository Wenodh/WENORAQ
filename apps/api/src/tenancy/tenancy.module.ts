import { Module } from "@nestjs/common";
import { PrismaModule } from "../prisma/prisma.module";
import { AuthModule } from "../auth/auth.module";
import { TenancyController } from "./tenancy.controller";
import { TenantContextGuard } from "./tenant-context.guard";
import { TenancyService } from "./tenancy.service";

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [TenancyController],
  providers: [TenantContextGuard, TenancyService],
  exports: [TenantContextGuard, TenancyService],
})
export class TenancyModule {}
