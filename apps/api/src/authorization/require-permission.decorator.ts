import { SetMetadata } from "@nestjs/common";
import { AssignmentScopeType } from "@prisma/client";

export const REQUIRED_PERMISSION = "wenoraq:required-permission";

export interface RequiredPermissionMetadata {
  permissionKey: string;
  scopeType: AssignmentScopeType;
  scopeParam?: string;
}

export const RequirePermission = (
  permissionKey: string,
  scopeType: AssignmentScopeType,
  scopeParam?: string,
) => SetMetadata(REQUIRED_PERMISSION, { permissionKey, scopeType, scopeParam } satisfies RequiredPermissionMetadata);
