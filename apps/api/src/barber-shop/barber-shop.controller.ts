import { Controller, Get, Headers, Param, Patch, Post, Query, Body, UseGuards } from "@nestjs/common";
import { AssignmentScopeType, SalonAppointmentStatus } from "@prisma/client";
import { PermissionGuard } from "../authorization/permission.guard";
import { RequirePermission } from "../authorization/require-permission.decorator";
import { SupabaseAuthGuard } from "../auth/supabase-auth.guard";
import { WenoraqIdentityGuard } from "../auth/wenoraq-identity.guard";
import { TenantContextGuard } from "../tenancy/tenant-context.guard";
import { CreateAppointmentDto } from "./dto/create-appointment.dto";
import { UpdateAppointmentStatusDto } from "./dto/update-appointment-status.dto";
import { BarberShopService } from "./barber-shop.service";

@Controller("barber-shop")
@UseGuards(SupabaseAuthGuard, WenoraqIdentityGuard, TenantContextGuard, PermissionGuard)
@RequirePermission("barber_shop.manage", AssignmentScopeType.BUSINESS)
export class BarberShopController {
  constructor(private readonly barberShop: BarberShopService) {}

  @Get("overview")
  overview(@Headers("x-tenant-id") tenantId: string) {
    return this.barberShop.overview(tenantId);
  }

  @Get("catalogue")
  catalogue(@Headers("x-tenant-id") tenantId: string) {
    return this.barberShop.catalogue(tenantId);
  }

  @Get("appointments")
  appointments(@Headers("x-tenant-id") tenantId: string, @Query("from") from?: string, @Query("to") to?: string) {
    return this.barberShop.listAppointments(tenantId, from, to);
  }

  @Post("appointments")
  createAppointment(@Headers("x-tenant-id") tenantId: string, @Body() input: CreateAppointmentDto) {
    return this.barberShop.createAppointment(tenantId, input);
  }

  @Patch("appointments/:id/status")
  updateStatus(@Headers("x-tenant-id") tenantId: string, @Param("id") id: string, @Body() input: UpdateAppointmentStatusDto) {
    return this.barberShop.updateStatus(tenantId, id, input.status as SalonAppointmentStatus);
  }
}
