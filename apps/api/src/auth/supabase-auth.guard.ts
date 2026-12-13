import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { SupabaseAuthService } from "./supabase-auth.service";

export interface SupabaseAuthenticatedRequest {
  headers: { authorization?: string | string[] };
  user?: { sub: string; email?: string };
}

@Injectable()
export class SupabaseAuthGuard implements CanActivate {
  constructor(private readonly authService: SupabaseAuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<SupabaseAuthenticatedRequest>();
    const authorization = request.headers.authorization;

    if (typeof authorization !== "string") {
      throw new UnauthorizedException("A valid bearer access token is required.");
    }

    const match = /^Bearer ([^\s]+)$/i.exec(authorization);
    if (!match) {
      throw new UnauthorizedException("A valid bearer access token is required.");
    }

    const user = await this.authService.verifyAccessToken(match[1]);
    if (!user) {
      throw new UnauthorizedException("The access token is invalid or expired.");
    }

    // Preserve the principal shape expected by TenantContextGuard.
    request.user = {
      sub: user.id,
      ...(user.email ? { email: user.email } : {}),
    };

    return true;
  }
}
