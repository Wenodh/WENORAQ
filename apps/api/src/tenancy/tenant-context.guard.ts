import {
  BadRequestException,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { AccountStatus, MembershipStatus } from "@prisma/client";
import { Request } from "express";
import { PrismaService } from "../prisma/prisma.service";

export interface AuthenticatedPrincipal {
  sub: string;
}

export interface TenantContext {
  id: string;
}

export interface TenantAwareRequest extends Request {
  user?: AuthenticatedPrincipal;
  tenant?: TenantContext;
}

/**
 * Resolves the requested tenant only after checking the authenticated user's
 * active membership. The header is a selector, never proof of authorization.
 *
 * Apply after the access-token authentication guard:
 * @UseGuards(SupabaseAuthGuard, WenoraqIdentityGuard, TenantContextGuard)
 */
@Injectable()
export class TenantContextGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<TenantAwareRequest>();
    const userId = request.user?.sub;

    if (!userId || typeof userId !== "string") {
      throw new UnauthorizedException("Authentication is required.");
    }

    const tenantHeader = request.headers["x-tenant-id"];
    if (
      typeof tenantHeader !== "string" ||
      tenantHeader.length === 0 ||
      tenantHeader.length > 128 ||
      tenantHeader.trim() !== tenantHeader ||
      tenantHeader.includes(",")
    ) {
      throw new BadRequestException("A single valid x-tenant-id header is required.");
    }

    const membership = await this.prisma.tenantMembership.findFirst({
      where: {
        tenantId: tenantHeader,
        userId,
        status: MembershipStatus.ACTIVE,
        user: { is: { status: AccountStatus.ACTIVE } },
        tenant: { is: { status: AccountStatus.ACTIVE } },
      },
      select: { tenantId: true },
    });

    if (!membership) {
      // Keep unknown tenants and non-members indistinguishable to the caller.
      throw new ForbiddenException("You do not have access to the selected tenant.");
    }

    request.tenant = { id: membership.tenantId };
    return true;
  }
}
