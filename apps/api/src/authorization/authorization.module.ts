import { Module } from "@nestjs/common";
import { PrismaModule } from "../prisma/prisma.module";
import { AuthorizationService } from "./authorization.service";
import { PermissionGuard } from "./permission.guard";
import { RoleManagementService } from "./role-management.service";

@Module({
  imports: [PrismaModule],
  providers: [AuthorizationService, PermissionGuard, RoleManagementService],
  exports: [AuthorizationService, PermissionGuard, RoleManagementService],
})
export class AuthorizationModule {}
