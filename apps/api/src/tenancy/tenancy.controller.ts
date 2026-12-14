import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UnauthorizedException,
  UseGuards,
} from "@nestjs/common";
import { Request } from "express";
import { SupabaseAuthGuard } from "../auth/supabase-auth.guard";
import { WenoraqIdentityGuard } from "../auth/wenoraq-identity.guard";
import { CreateTenantDto } from "./create-tenant.dto";
import { TenancyService } from "./tenancy.service";

interface AuthenticatedTenantRequest extends Request {
  user?: { sub: string };
}

@Controller("tenants")
@UseGuards(SupabaseAuthGuard, WenoraqIdentityGuard)
export class TenancyController {
  constructor(private readonly tenancyService: TenancyService) {}

  @Post()
  onboard(
    @Req() request: AuthenticatedTenantRequest,
    @Body() input: CreateTenantDto,
  ) {
    const userId = request.user?.sub;
    if (!userId) {
      throw new UnauthorizedException("Authentication is required.");
    }
    return this.tenancyService.onboard(userId, input);
  }

  @Get()
  list(@Req() request: AuthenticatedTenantRequest) {
    const userId = request.user?.sub;
    if (!userId) {
      throw new UnauthorizedException("Authentication is required.");
    }
    return this.tenancyService.listForUser(userId);
  }
}
