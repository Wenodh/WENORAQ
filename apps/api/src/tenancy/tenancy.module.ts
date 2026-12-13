import { Module } from "@nestjs/common";
import { PrismaModule } from "../prisma/prisma.module";
import { TenantContextGuard } from "./tenant-context.guard";

@Module({
  imports: [PrismaModule],
  providers: [TenantContextGuard],
  exports: [TenantContextGuard],
})
export class TenancyModule {}
