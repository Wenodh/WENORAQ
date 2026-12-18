import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { PrismaModule } from "../prisma/prisma.module";
import { TenantContextGuard } from "./tenant-context.guard";

@Module({
  imports: [PrismaModule, AuthModule],
  providers: [TenantContextGuard],
  exports: [TenantContextGuard],
})
export class TenancyModule {}
