import { ConflictException, Injectable } from "@nestjs/common";
import { AccountStatus, MembershipStatus } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";

export interface OnboardTenantInput {
  name: string;
  slug: string;
}

@Injectable()
export class TenancyService {
  constructor(private readonly prisma: PrismaService) {}

  async onboard(userId: string, input: OnboardTenantInput) {
    const existing = await this.prisma.tenant.findUnique({
      where: { slug: input.slug },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictException("A tenant with this slug already exists.");
    }

    return this.prisma.$transaction(async (tx) => {
      const tenant = await tx.tenant.create({
        data: {
          name: input.name,
          slug: input.slug,
          status: AccountStatus.ACTIVE,
        },
        select: { id: true, name: true, slug: true, status: true },
      });

      await tx.tenantMembership.create({
        data: {
          tenantId: tenant.id,
          userId,
          status: MembershipStatus.ACTIVE,
        },
      });

      await tx.auditLog.create({
        data: {
          tenantId: tenant.id,
          actorUserId: userId,
          action: "TENANT_ONBOARDING_COMPLETED",
          entityType: "tenant",
          entityId: tenant.id,
          metadata: { name: tenant.name, slug: tenant.slug },
        },
      });

      return {
        ...tenant,
        membership: MembershipStatus.ACTIVE,
      };
    });
  }

  async listForUser(userId: string) {
    const memberships = await this.prisma.tenantMembership.findMany({
      where: {
        userId,
        status: MembershipStatus.ACTIVE,
        tenant: { status: AccountStatus.ACTIVE },
        user: { status: AccountStatus.ACTIVE },
      },
      select: {
        tenant: {
          select: { id: true, name: true, slug: true, status: true },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    return memberships.map((membership) => membership.tenant);
  }
}
