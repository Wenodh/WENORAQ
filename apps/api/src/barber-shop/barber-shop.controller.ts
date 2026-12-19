import { Controller, Get, Headers, Param, Patch, Post, Query, Body, UseGuards } from "@nestjs/common";
import { AssignmentScopeType, SalonAppointmentStatus } from "@prisma/client";
import { PermissionGuard } from "../authorization/permission.guard";
import { RequirePermission } from "../authorization/require-permission.decorator";
import { SupabaseAuthGuard } from "../auth/supabase-auth.guard";
import { WenoraqIdentityGuard } from "../auth/wenoraq-identity.guard";
import { TenantContextGuard } from "../tenancy/tenant-context.guard";
import { CreateAppointmentDto } from "./dto/create-appointment.dto";
import { CreateWalkInSaleDto } from "./dto/create-walk-in-sale.dto";
import { RecordAppointmentPaymentDto } from "./dto/record-appointment-payment.dto";
import { CreateSalonExpenseDto } from "./dto/create-salon-expense.dto";
import { CreateBarberShopFeedbackDto } from "./dto/create-barber-shop-feedback.dto";
import { CreateServiceDto, UpdateServiceDto } from "./dto/service.dto";
import { CreateStaffDto, UpdateStaffDto } from "./dto/staff.dto";
import { UpdateAppointmentStatusDto } from "./dto/update-appointment-status.dto";
import { BarberShopService } from "./barber-shop.service";

@Controller("barber-shop")
@UseGuards(SupabaseAuthGuard, WenoraqIdentityGuard, TenantContextGuard, PermissionGuard)
@RequirePermission("barber_shop.manage", AssignmentScopeType.BUSINESS)
export class BarberShopController {
  constructor(private readonly barberShop: BarberShopService) {}

  @Post("feedback")
  submitFeedback(@Headers("x-tenant-id") tenantId: string, @Body() input: CreateBarberShopFeedbackDto) { return this.barberShop.submitFeedback(tenantId, input); }

  @Get("overview")
  overview(@Headers("x-tenant-id") tenantId: string) {
    return this.barberShop.overview(tenantId);
  }

  @Get("catalogue")
  catalogue(@Headers("x-tenant-id") tenantId: string) {
    return this.barberShop.catalogue(tenantId);
  }

  @Post("services")
  createService(@Headers("x-tenant-id") tenantId: string, @Body() input: CreateServiceDto) { return this.barberShop.createService(tenantId, input); }

  @Patch("services/:id")
  updateService(@Headers("x-tenant-id") tenantId: string, @Param("id") id: string, @Body() input: UpdateServiceDto) { return this.barberShop.updateService(tenantId, id, input); }

  @Post("staff")
  createStaff(@Headers("x-tenant-id") tenantId: string, @Body() input: CreateStaffDto) { return this.barberShop.createStaff(tenantId, input); }

  @Patch("staff/:id")
  updateStaff(@Headers("x-tenant-id") tenantId: string, @Param("id") id: string, @Body() input: UpdateStaffDto) { return this.barberShop.updateStaff(tenantId, id, input); }

  @Get("sales/walk-ins")
  walkInSales(@Headers("x-tenant-id") tenantId: string) { return this.barberShop.listWalkInSales(tenantId); }

  @Post("sales/walk-ins")
  createWalkInSale(@Headers("x-tenant-id") tenantId: string, @Body() input: CreateWalkInSaleDto) { return this.barberShop.createWalkInSale(tenantId, input); }

  @Get("customers")
  customers(@Headers("x-tenant-id") tenantId: string, @Query("search") search?: string) { return this.barberShop.listCustomers(tenantId, search); }

  @Get("customers/:id/history")
  customerHistory(@Headers("x-tenant-id") tenantId: string, @Param("id") id: string) { return this.barberShop.customerHistory(tenantId, id); }

  @Post("appointments/:id/payment")
  recordAppointmentPayment(@Headers("x-tenant-id") tenantId: string, @Param("id") id: string, @Body() input: RecordAppointmentPaymentDto) { return this.barberShop.recordAppointmentPayment(tenantId, id, input.paymentMethod); }

  @Get("reconciliation")
  reconciliation(@Headers("x-tenant-id") tenantId: string, @Query("date") date?: string) { return this.barberShop.dailyReconciliation(tenantId, date); }

  @Post("expenses")
  createExpense(@Headers("x-tenant-id") tenantId: string, @Body() input: CreateSalonExpenseDto) { return this.barberShop.createExpense(tenantId, input); }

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
