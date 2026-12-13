import {
  createParamDecorator,
  ExecutionContext,
  InternalServerErrorException,
} from "@nestjs/common";
import { TenantAwareRequest } from "./tenant-context.guard";

export const CurrentTenantId = createParamDecorator(
  (_data: unknown, context: ExecutionContext): string => {
    const request = context.switchToHttp().getRequest<TenantAwareRequest>();
    if (!request.tenant?.id) {
      throw new InternalServerErrorException(
        "Tenant context is unavailable. Apply TenantContextGuard to this route.",
      );
    }
    return request.tenant.id;
  },
);
