import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { AccountStatus, AssignmentScopeType, AssignmentStatus, BusinessType, MembershipStatus, RoleKind } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";

interface VerifiedIdentity {
  authSubject?: string;
  email?: string;
}

@Injectable()
export class OnboardingService {
  constructor(private readonly prisma: PrismaService) {}

  async getStatus(identity: VerifiedIdentity) {
    if (!identity.authSubject) {
      throw new UnauthorizedException("A verified Supabase identity is required.");
    }

    const user = await this.prisma.user.findUnique({
      where: { authSubject: identity.authSubject },
      include: {
        memberships: {
          where: { status: MembershipStatus.ACTIVE, tenant: { is: { status: AccountStatus.ACTIVE } } },
          include: { tenant: true },
        },
      },
    });

    if (!user || user.status !== AccountStatus.ACTIVE) {
      return { businesses: [] };
    }

    return {
      businesses: user.memberships.map(({ tenant, status }) => ({
        id: tenant.id,
        name: tenant.name,
        slug: tenant.slug,
        businessType: tenant.businessType,
        membershipStatus: status,
      })),
    };
  }

  async createFirstBusiness(identity: VerifiedIdentity, rawName: string, businessType: BusinessType = BusinessType.ACCOMMODATION) {
    const authSubject = identity.authSubject;
    if (!authSubject) {
      throw new UnauthorizedException("A verified Supabase identity is required.");
    }

    const name = rawName.trim().replace(/\s+/g, " ");
    if (name.length < 2) {
      throw new BadRequestException("Business name must contain at least two non-space characters.");
    }

    const slug = this.toSlug(name);
    if (!slug) {
      throw new BadRequestException("Choose a business name containing letters or numbers.");
    }

    const existing = await this.prisma.user.findUnique({
      where: { authSubject },
      include: { memberships: { include: { tenant: true } } },
    });

    if (existing && existing.status !== AccountStatus.ACTIVE) {
      throw new ForbiddenException("This WENORAQ account is not active.");
    }

    if (existing?.memberships.length) {
      const prior = existing.memberships.find(
        (membership) => membership.tenant.slug === slug && membership.status === MembershipStatus.ACTIVE && membership.tenant.status === AccountStatus.ACTIVE,
      );
      if (prior) {
        return { tenant: prior.tenant, membership: prior, alreadyCreated: true };
      }
      throw new ConflictException("This account already has a business membership. Use business management to add or restore access.");
    }

    try {
      return await this.prisma.$transaction(async (tx) => {
        const user = existing ?? await tx.user.create({
          data: {
            authSubject,
            ...(identity.email ? { email: identity.email } : {}),
            status: AccountStatus.ACTIVE,
          },
        });

        const tenant = await tx.tenant.create({
          data: { name, slug, businessType, status: AccountStatus.ACTIVE },
        });

        if (businessType === BusinessType.BARBER_SHOP) {
          // Start owners with an editable, practical service menu instead of an empty workspace.
          await tx.salonService.createMany({
            data: [
              { tenantId: tenant.id, name: "Classic Haircut", description: "Standard haircut", durationMinutes: 30, pricePaise: 25000 },
              { tenantId: tenant.id, name: "Beard Trim", description: "Beard shaping and trim", durationMinutes: 20, pricePaise: 15000 },
              { tenantId: tenant.id, name: "Haircut + Beard", description: "Haircut with beard trim", durationMinutes: 45, pricePaise: 35000 },
              { tenantId: tenant.id, name: "Hair Wash", description: "Hair wash and rinse", durationMinutes: 15, pricePaise: 12000 },
              { tenantId: tenant.id, name: "Hair Colour", description: "Basic hair colouring service", durationMinutes: 60, pricePaise: 90000 },
            ],
          });
        }

        const membership = await tx.tenantMembership.create({
          data: {
            tenantId: tenant.id,
            userId: user.id,
            status: MembershipStatus.ACTIVE,
          },
        });

        if (businessType === BusinessType.BARBER_SHOP) {
          // The first business creator receives an explicit business-scoped owner role.
          // Membership alone never grants operational access.
          const ownerRole = await tx.role.create({
            data: {
              tenantId: tenant.id,
              key: "business-owner",
              name: "Business Owner",
              kind: RoleKind.PREDEFINED,
            },
          });
          const managePermission = await tx.permission.upsert({
            where: { key: "barber_shop.manage" },
            update: {},
            create: {
              key: "barber_shop.manage",
              name: "Manage barber shop",
              description: "Manage services, staff, customers and appointments for this barber shop.",
              module: "barber_shop",
              isPlatformOnly: false,
            },
          });
          await tx.rolePermission.create({
            data: { tenantId: tenant.id, roleId: ownerRole.id, permissionId: managePermission.id },
          });
          await tx.userAssignment.create({
            data: {
              tenantId: tenant.id,
              userId: user.id,
              roleId: ownerRole.id,
              scopeType: AssignmentScopeType.BUSINESS,
              status: AssignmentStatus.ACTIVE,
              createdByUserId: user.id,
            },
          });
        }

        await tx.auditLog.create({
          data: {
            tenantId: tenant.id,
            actorUserId: user.id,
            action: "BUSINESS_CREATED",
            entityType: "TENANT",
            entityId: tenant.id,
            metadata: { source: "first_business_onboarding" },
          },
        });

        return { tenant, membership, alreadyCreated: false };
      });
    } catch (error) {
      if (this.isUniqueConstraintError(error)) {
        const retry = await this.prisma.user.findUnique({
          where: { authSubject },
          include: { memberships: { include: { tenant: true } } },
        });
        const prior = retry?.memberships.find(
          (membership) => membership.tenant.slug === slug && membership.status === MembershipStatus.ACTIVE && membership.tenant.status === AccountStatus.ACTIVE,
        );
        if (prior) {
          return { tenant: prior.tenant, membership: prior, alreadyCreated: true };
        }
        throw new ConflictException("That business URL is already in use, or this account was onboarded concurrently. Try a different business name.");
      }
      throw error;
    }
  }

  private toSlug(value: string): string {
    return value
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 60)
      .replace(/-$/g, "");
  }

  private isUniqueConstraintError(error: unknown): boolean {
    return typeof error === "object" && error !== null && "code" in error &&
      (error as { code?: string }).code === "P2002";
  }
}
