import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { AccountStatus } from "@prisma/client";
import { Request } from "express";
import { PrismaService } from "../prisma/prisma.service";

interface IdentityRequest extends Request {
  user?: {
    sub: string;
    authSubject?: string;
    email?: string;
  };
}

/**
 * Resolves a verified Supabase subject to an explicitly provisioned WENORAQ
 * user. Apply after SupabaseAuthGuard and before TenantContextGuard.
 */
@Injectable()
export class WenoraqIdentityGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<IdentityRequest>();
    const authSubject = request.user?.authSubject;

    if (!authSubject || typeof authSubject !== "string") {
      throw new UnauthorizedException("A verified Supabase identity is required.");
    }

    const user = await this.prisma.user.findUnique({
      where: { authSubject },
      select: { id: true, status: true },
    });

    if (!user || user.status !== AccountStatus.ACTIVE) {
      throw new ForbiddenException("This identity does not have an active WENORAQ account.");
    }

    request.user = {
      ...request.user,
      sub: user.id,
      authSubject,
    };

    return true;
  }
}
