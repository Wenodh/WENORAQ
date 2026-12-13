import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { AssignmentScopeType } from "@prisma/client";
import { Request } from "express";
import { AuthorizationService, PermissionCheck } from "./authorization.service";
import { REQUIRED_PERMISSION, RequiredPermissionMetadata } from "./require-permission.decorator";

interface AuthorizedRequest extends Request {
  user?: { sub: string };
  tenant?: { id: string };
}

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly authorization: AuthorizationService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const required = this.reflector.getAllAndOverride<RequiredPermissionMetadata>(
      REQUIRED_PERMISSION,
      [context.getHandler(), context.getClass()],
    );
    if (!required) return true;

    const request = context.switchToHttp().getRequest<AuthorizedRequest>();
    const userId = request.user?.sub;
    const tenantId = request.tenant?.id;
    if (!userId || !tenantId) {
      throw new UnauthorizedException("Authenticated user and resolved tenant context are required.");
    }

    const scope: PermissionCheck = {
      userId,
      tenantId,
      permissionKey: required.permissionKey,
      scopeType: required.scopeType,
    };

    if (required.scopeType === AssignmentScopeType.BRAND) {
      const brandId = request.params[required.scopeParam ?? "brandId"];
      if (typeof brandId !== "string" || !brandId.trim()) {
        throw new ForbiddenException("A single brand scope is required.");
      }
      scope.brandId = brandId;
    } else if (required.scopeType === AssignmentScopeType.PROPERTY) {
      const propertyId = request.params[required.scopeParam ?? "propertyId"];
      if (typeof propertyId !== "string" || !propertyId.trim()) {
        throw new ForbiddenException("A single property scope is required.");
      }
      scope.propertyId = propertyId;
    }

    if (!(await this.authorization.hasPermission(scope))) {
      throw new ForbiddenException("You do not have permission to perform this action at the requested scope.");
    }
    return true;
  }
}
