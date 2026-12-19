import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { SalonAppointmentStatus, SalonPaymentMethod } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";

const activeStatuses = [SalonAppointmentStatus.SCHEDULED, SalonAppointmentStatus.CONFIRMED];

function getIndiaDayRange(date?: string) {
  let year: number; let month: number; let day: number;
  if (date !== undefined) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new BadRequestException("Date must use YYYY-MM-DD.");
    const [y, m, d] = date.split("-").map(Number);
    const check = new Date(Date.UTC(y, m - 1, d));
    if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) throw new BadRequestException("Choose a valid calendar date.");
    year = y; month = m - 1; day = d;
  } else {
    const india = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
    year = india.getUTCFullYear(); month = india.getUTCMonth(); day = india.getUTCDate();
  }
  const start = new Date(Date.UTC(year, month, day) - 5.5 * 60 * 60 * 1000);
  return { start, end: new Date(start.getTime() + 24 * 60 * 60 * 1000) };
}

@Injectable()
export class BarberShopService {
  constructor(private readonly prisma: PrismaService) {}

  async submitFeedback(tenantId: string, input: { category: string; rating: number; comment?: string }) {
    const comment = input.comment?.trim() || null;
    const feedbackId = `pilot-feedback-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    await this.prisma.auditLog.create({
      data: { tenantId, action: "BARBER_SHOP_FEEDBACK_SUBMITTED", entityType: "BARBER_SHOP_FEEDBACK", entityId: feedbackId, metadata: { category: input.category, rating: input.rating, comment } },
    });
    return { submitted: true };
  }

  async overview(tenantId: string) {
    const { start, end } = getIndiaDayRange();
    const [appointments, completed, appointmentPayments, walkInSales, upcoming, services, staff, customers] = await Promise.all([
      this.prisma.salonAppointment.count({ where: { tenantId, startsAt: { gte: start, lt: end }, status: { not: SalonAppointmentStatus.CANCELLED } } }),
      this.prisma.salonAppointment.aggregate({ where: { tenantId, startsAt: { gte: start, lt: end }, status: SalonAppointmentStatus.COMPLETED }, _sum: { pricePaise: true }, _count: true }),
      this.prisma.salonAppointmentPayment.aggregate({ where: { tenantId, paidAt: { gte: start, lt: end } }, _sum: { amountPaise: true }, _count: true }),
      this.prisma.salonSale.aggregate({ where: { tenantId, paidAt: { gte: start, lt: end } }, _sum: { totalPaise: true }, _count: true }),
      this.prisma.salonAppointment.count({ where: { tenantId, startsAt: { gte: new Date() }, status: { in: activeStatuses } } }),
      this.prisma.salonService.count({ where: { tenantId, isActive: true } }),
      this.prisma.salonStaff.count({ where: { tenantId, isActive: true } }),
      this.prisma.salonCustomer.count({ where: { tenantId } }),
    ]);
    return {
      today: { appointments, completed: completed._count, paidAppointments: appointmentPayments._count, walkInSales: walkInSales._count, revenuePaise: (appointmentPayments._sum.amountPaise ?? 0) + (walkInSales._sum.totalPaise ?? 0) },
      upcomingAppointments: upcoming,
      activeServices: services,
      activeStaff: staff,
      totalCustomers: customers,
    };
  }

  async catalogue(tenantId: string) {
    const [services, staff] = await Promise.all([
      this.prisma.salonService.findMany({ where: { tenantId }, orderBy: { name: "asc" }, select: { id: true, name: true, description: true, durationMinutes: true, pricePaise: true, isActive: true } }),
      this.prisma.salonStaff.findMany({ where: { tenantId }, orderBy: { displayName: "asc" }, select: { id: true, displayName: true, phone: true, isActive: true } }),
    ]);
    return { services, staff };
  }

  async createService(tenantId: string, input: { name: string; description?: string; durationMinutes: number; pricePaise: number }) {
    return this.prisma.salonService.create({ data: { tenantId, name: input.name.trim(), description: input.description?.trim() || null, durationMinutes: input.durationMinutes, pricePaise: input.pricePaise } });
  }

  async updateService(tenantId: string, id: string, input: { name?: string; description?: string; durationMinutes?: number; pricePaise?: number; isActive?: boolean }) {
    const existing = await this.prisma.salonService.findFirst({ where: { id, tenantId }, select: { id: true } });
    if (!existing) throw new NotFoundException("Service not found.");
    return this.prisma.salonService.update({ where: { id }, data: { ...input, ...(input.name !== undefined ? { name: input.name.trim() } : {}), ...(input.description !== undefined ? { description: input.description.trim() || null } : {}) } });
  }

  async createStaff(tenantId: string, input: { displayName: string; phone?: string }) {
    return this.prisma.salonStaff.create({ data: { tenantId, displayName: input.displayName.trim(), phone: input.phone?.trim() || null } });
  }

  async updateStaff(tenantId: string, id: string, input: { displayName?: string; phone?: string; isActive?: boolean }) {
    const existing = await this.prisma.salonStaff.findFirst({ where: { id, tenantId }, select: { id: true } });
    if (!existing) throw new NotFoundException("Staff member not found.");
    return this.prisma.salonStaff.update({ where: { id }, data: { ...input, ...(input.displayName !== undefined ? { displayName: input.displayName.trim() } : {}), ...(input.phone !== undefined ? { phone: input.phone.trim() || null } : {}) } });
  }

  listAppointments(tenantId: string, from?: string, to?: string) {
    const startsAt: { gte?: Date; lt?: Date } = {};
    if (from) {
      const parsed = new Date(from);
      if (Number.isNaN(parsed.getTime())) throw new BadRequestException("Invalid from date.");
      startsAt.gte = parsed;
    }
    if (to) {
      const parsed = new Date(to);
      if (Number.isNaN(parsed.getTime())) throw new BadRequestException("Invalid to date.");
      startsAt.lt = parsed;
    }
    return this.prisma.salonAppointment.findMany({
      where: { tenantId, ...(Object.keys(startsAt).length ? { startsAt } : {}) },
      orderBy: { startsAt: "asc" },
      take: 200,
      select: {
        id: true, startsAt: true, endsAt: true, status: true, pricePaise: true, customerNote: true,
        payment: { select: { id: true, receiptNumber: true, amountPaise: true, paymentMethod: true, paidAt: true } },
        service: { select: { name: true } },
        staff: { select: { displayName: true } },
        customer: { select: { fullName: true, phone: true } },
      },
    });
  }

  async createAppointment(tenantId: string, input: {
    serviceId: string; staffId: string; customerName: string; customerPhone: string; startsAt: string; customerNote?: string;
  }) {
    const startsAt = new Date(input.startsAt);
    if (Number.isNaN(startsAt.getTime()) || startsAt.getTime() <= Date.now()) {
      throw new BadRequestException("Choose a valid future appointment time.");
    }
    const [service, staff] = await Promise.all([
      this.prisma.salonService.findFirst({ where: { id: input.serviceId, tenantId, isActive: true } }),
      this.prisma.salonStaff.findFirst({ where: { id: input.staffId, tenantId, isActive: true } }),
    ]);
    if (!service || !staff) throw new BadRequestException("Select an active service and staff member from this shop.");
    const endsAt = new Date(startsAt.getTime() + service.durationMinutes * 60_000);
    const phone = input.customerPhone.trim().replace(/[\s()-]/g, "");
    const fullName = input.customerName.trim().replace(/\s+/g, " ");
    if (phone.length < 7) throw new BadRequestException("Enter a valid customer phone number.");

    try {
      return await this.prisma.$transaction(async (tx) => {
        // Check and insert in one serializable transaction to prevent double-booking races.
        const overlap = await tx.salonAppointment.findFirst({
          where: { tenantId, staffId: staff.id, status: { in: activeStatuses }, startsAt: { lt: endsAt }, endsAt: { gt: startsAt } },
          select: { id: true },
        });
        if (overlap) throw new ConflictException("This staff member already has an appointment during that time.");

        const customer = await tx.salonCustomer.upsert({
          where: { tenantId_phone: { tenantId, phone } },
          create: { tenantId, fullName, phone },
          update: { fullName },
        });
        return tx.salonAppointment.create({
          data: {
            tenantId, serviceId: service.id, staffId: staff.id, customerId: customer.id,
            startsAt, endsAt, pricePaise: service.pricePaise,
            customerNote: input.customerNote?.trim() || null,
          },
          select: { id: true, startsAt: true, endsAt: true, status: true, pricePaise: true },
        });
      }, { isolationLevel: "Serializable" });
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error && (error as { code?: string }).code === "P2034") {
        throw new ConflictException("This slot was booked by another request. Choose another time.");
      }
      throw error;
    }
  }


  async createWalkInSale(tenantId: string, input: {
    customerName?: string; customerPhone?: string; paymentMethod: SalonPaymentMethod;
    items: { serviceId: string; quantity: number; staffId?: string }[];
  }) {
    if (!input.items.length || input.items.length > 20) throw new BadRequestException("Add between 1 and 20 service lines.");
    const serviceIds = [...new Set(input.items.map((item) => item.serviceId))];
    const staffIds = [...new Set(input.items.flatMap((item) => item.staffId ? [item.staffId] : []))];
    const [services, staff] = await Promise.all([
      this.prisma.salonService.findMany({ where: { tenantId, id: { in: serviceIds }, isActive: true } }),
      staffIds.length ? this.prisma.salonStaff.findMany({ where: { tenantId, id: { in: staffIds }, isActive: true } }) : Promise.resolve([]),
    ]);
    if (services.length !== serviceIds.length) throw new BadRequestException("One or more services are no longer active.");
    if (staff.length !== staffIds.length) throw new BadRequestException("One or more staff members are no longer active.");
    const serviceById = new Map(services.map((item) => [item.id, item]));
    const staffById = new Map(staff.map((item) => [item.id, item]));
    const lines = input.items.map((item) => {
      if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) throw new BadRequestException("Quantity must be between 1 and 20.");
      const service = serviceById.get(item.serviceId)!;
      const unitPricePaise = service.pricePaise;
      return { serviceName: service.name, staffName: item.staffId ? staffById.get(item.staffId)!.displayName : null, quantity: item.quantity, unitPricePaise, lineTotalPaise: unitPricePaise * item.quantity };
    });
    const totalPaise = lines.reduce((sum, item) => sum + item.lineTotalPaise, 0);
    if (!Number.isSafeInteger(totalPaise) || totalPaise <= 0) throw new BadRequestException("Sale total must be greater than zero.");
    const customerName = input.customerName?.trim().replace(/\s+/g, " ") || null;
    const customerPhone = input.customerPhone?.trim().replace(/[\s()-]/g, "") || null;
    if ((customerName && !customerPhone) || (!customerName && customerPhone)) throw new BadRequestException("Enter both customer name and phone, or leave both blank.");
    if (customerPhone && customerPhone.length < 7) throw new BadRequestException("Enter a valid customer phone number.");
    const receiptNumber = "WQ-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-" + Date.now().toString(36).toUpperCase();
    return this.prisma.$transaction(async (tx) => {
      const customer = customerName && customerPhone
        ? await tx.salonCustomer.upsert({
            where: { tenantId_phone: { tenantId, phone: customerPhone } },
            create: { tenantId, fullName: customerName, phone: customerPhone },
            update: { fullName: customerName },
          })
        : null;
      return tx.salonSale.create({
        data: { tenantId, receiptNumber, customerName, customerPhone, customerId: customer?.id ?? null, totalPaise, paymentMethod: input.paymentMethod, items: { create: lines.map((line) => ({ tenantId, ...line })) } },
        include: { items: true },
      });
    });
  }

  async listWalkInSales(tenantId: string) {
    const { start, end } = getIndiaDayRange();
    return this.prisma.salonSale.findMany({ where: { tenantId, paidAt: { gte: start, lt: end } }, orderBy: { paidAt: "desc" }, take: 100, include: { items: true } });
  }


  async listCustomers(tenantId: string, search?: string) {
    const term = search?.trim();
    const customers = await this.prisma.salonCustomer.findMany({
      where: { tenantId, ...(term ? { OR: [{ fullName: { contains: term, mode: "insensitive" as const } }, { phone: { contains: term } }] } : {}) },
      orderBy: { updatedAt: "desc" }, take: 100,
      include: { _count: { select: { appointments: true, sales: true } } },
    });
    return customers.map((customer) => ({
      id: customer.id, fullName: customer.fullName, phone: customer.phone,
      createdAt: customer.createdAt, updatedAt: customer.updatedAt,
      appointmentCount: customer._count.appointments, walkInCount: customer._count.sales,
      visitCount: customer._count.appointments + customer._count.sales,
    }));
  }

  async customerHistory(tenantId: string, customerId: string) {
    const customer = await this.prisma.salonCustomer.findFirst({ where: { tenantId, id: customerId }, select: { id: true, fullName: true, phone: true, email: true, createdAt: true } });
    if (!customer) throw new NotFoundException("Customer not found.");
    const [appointments, sales] = await Promise.all([
      this.prisma.salonAppointment.findMany({ where: { tenantId, customerId }, orderBy: { startsAt: "desc" }, take: 100, include: { service: { select: { name: true } }, staff: { select: { displayName: true } }, payment: true } }),
      this.prisma.salonSale.findMany({ where: { tenantId, customerId }, orderBy: { paidAt: "desc" }, take: 100, include: { items: true } }),
    ]);
    const visits = [
      ...appointments.map((item) => ({ type: "APPOINTMENT", id: item.id, occurredAt: item.startsAt, status: item.status, serviceName: item.service.name, staffName: item.staff.displayName, amountPaise: item.pricePaise, payment: item.payment ? { receiptNumber: item.payment.receiptNumber, amountPaise: item.payment.amountPaise, paymentMethod: item.payment.paymentMethod, paidAt: item.payment.paidAt } : null })),
      ...sales.map((item) => ({ type: "WALK_IN", id: item.id, occurredAt: item.paidAt, status: "PAID", serviceName: item.items.map((line) => line.serviceName + " × " + line.quantity).join(", "), staffName: item.items.map((line) => line.staffName).filter(Boolean).join(", ") || null, amountPaise: item.totalPaise, payment: { receiptNumber: item.receiptNumber, amountPaise: item.totalPaise, paymentMethod: item.paymentMethod, paidAt: item.paidAt } })),
    ].sort((a, b) => new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime());
    return { customer, visits, totalVisits: visits.length, totalPaidPaise: visits.reduce((sum, visit) => sum + (visit.payment?.amountPaise ?? 0), 0) };
  }

  async recordAppointmentPayment(tenantId: string, appointmentId: string, paymentMethod: SalonPaymentMethod) {
    const appointment = await this.prisma.salonAppointment.findFirst({ where: { tenantId, id: appointmentId }, select: { id: true, pricePaise: true, status: true } });
    if (!appointment) throw new NotFoundException("Appointment not found.");
    if (appointment.status === SalonAppointmentStatus.CANCELLED || appointment.status === SalonAppointmentStatus.NO_SHOW) throw new BadRequestException("Cancelled or no-show appointments cannot be paid.");
    if (appointment.pricePaise <= 0) throw new BadRequestException("Appointment amount must be greater than zero.");
    const receiptNumber = "WQ-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-AP-" + Date.now().toString(36).toUpperCase();
    try {
      return await this.prisma.salonAppointmentPayment.create({
        data: { tenantId, appointmentId, receiptNumber, amountPaise: appointment.pricePaise, paymentMethod },
      });
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error && (error as { code?: string }).code === "P2002") throw new ConflictException("This appointment has already been paid.");
      throw error;
    }
  }


  async dailyReconciliation(tenantId: string, date?: string) {
    const { start, end } = getIndiaDayRange(date);
    const [appointmentPayments, walkInSales, expenses] = await Promise.all([
      this.prisma.salonAppointmentPayment.findMany({
        where: { tenantId, paidAt: { gte: start, lt: end } },
        orderBy: { paidAt: "asc" },
        select: { id: true, receiptNumber: true, amountPaise: true, paymentMethod: true, paidAt: true, appointment: { select: { customer: { select: { fullName: true } }, service: { select: { name: true } } } } },
      }),
      this.prisma.salonSale.findMany({
        where: { tenantId, paidAt: { gte: start, lt: end } },
        orderBy: { paidAt: "asc" },
        select: { id: true, receiptNumber: true, totalPaise: true, paymentMethod: true, paidAt: true, customerName: true, items: { select: { serviceName: true } } },
      }),
      this.prisma.salonExpense.findMany({
        where: { tenantId, incurredAt: { gte: start, lt: end } },
        orderBy: { incurredAt: "desc" },
        select: { id: true, description: true, category: true, amountPaise: true, paymentMethod: true, incurredAt: true },
      }),
    ]);
    const collections = [
      ...appointmentPayments.map((item) => ({ id: item.id, type: "APPOINTMENT", receiptNumber: item.receiptNumber, description: item.appointment.customer.fullName + " · " + item.appointment.service.name, amountPaise: item.amountPaise, paymentMethod: item.paymentMethod, paidAt: item.paidAt })),
      ...walkInSales.map((item) => ({ id: item.id, type: "WALK_IN", receiptNumber: item.receiptNumber, description: item.customerName || item.items.map((line) => line.serviceName).join(", "), amountPaise: item.totalPaise, paymentMethod: item.paymentMethod, paidAt: item.paidAt })),
    ].sort((a, b) => a.paidAt.getTime() - b.paidAt.getTime());
    const methods: SalonPaymentMethod[] = [SalonPaymentMethod.CASH, SalonPaymentMethod.UPI, SalonPaymentMethod.CARD];
    const collectedPaise = collections.reduce((sum, item) => sum + item.amountPaise, 0);
    const expensesPaise = expenses.reduce((sum, item) => sum + item.amountPaise, 0);
    return {
      date: date || new Date(start.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10),
      collections,
      expenses,
      summary: {
        collectedPaise,
        appointmentCollectionsPaise: appointmentPayments.reduce((sum, item) => sum + item.amountPaise, 0),
        walkInCollectionsPaise: walkInSales.reduce((sum, item) => sum + item.totalPaise, 0),
        expensePaise: expensesPaise,
        netCashMovementPaise: collectedPaise - expensesPaise,
        transactionCount: collections.length,
        expenseCount: expenses.length,
        byPaymentMethod: methods.map((method) => ({
          method,
          collectedPaise: collections.filter((item) => item.paymentMethod === method).reduce((sum, item) => sum + item.amountPaise, 0),
          expensePaise: expenses.filter((item) => item.paymentMethod === method).reduce((sum, item) => sum + item.amountPaise, 0),
        })),
      },
    };
  }

  async createExpense(tenantId: string, input: { description: string; category: string; amountPaise: number; paymentMethod?: SalonPaymentMethod; incurredAt?: string }) {
    if (!Number.isSafeInteger(input.amountPaise) || input.amountPaise <= 0) throw new BadRequestException("Expense amount must be greater than zero.");
    const incurredAt = input.incurredAt ? new Date(input.incurredAt) : new Date();
    if (Number.isNaN(incurredAt.getTime())) throw new BadRequestException("Enter a valid expense date.");
    return this.prisma.salonExpense.create({
      data: { tenantId, description: input.description.trim(), category: input.category.trim(), amountPaise: input.amountPaise, paymentMethod: input.paymentMethod ?? null, incurredAt },
    });
  }

  async updateStatus(tenantId: string, id: string, status: SalonAppointmentStatus) {
    const existing = await this.prisma.salonAppointment.findFirst({ where: { id, tenantId }, select: { id: true, status: true, endsAt: true } });
    if (!existing) throw new NotFoundException("Appointment not found.");
    if (status === SalonAppointmentStatus.NO_SHOW && existing.endsAt.getTime() > Date.now()) {
      throw new ConflictException("An appointment can only be marked no-show after its scheduled end time.");
    }
    if (existing.status === SalonAppointmentStatus.CANCELLED || existing.status === SalonAppointmentStatus.NO_SHOW) {
      throw new ConflictException("A cancelled or no-show appointment cannot be changed.");
    }
    if (existing.status === SalonAppointmentStatus.COMPLETED && status !== SalonAppointmentStatus.COMPLETED) {
      throw new ConflictException("A completed appointment cannot be reopened.");
    }
    return this.prisma.salonAppointment.update({
      where: { id },
      data: { status },
      select: { id: true, status: true, startsAt: true, pricePaise: true },
    });
  }
}
