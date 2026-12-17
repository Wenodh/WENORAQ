import { Injectable } from "@nestjs/common";
import { AccountStatus, AssignmentScopeType, AssignmentStatus, MembershipStatus, PropertyStatus } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";

export interface PermissionCheck {
  tenantId: string;
  userId: string;
  permissionKey: string;
  scopeType: AssignmentScopeType;
  brandId?: string;
  propertyId?: string;
}

@Injectable()
export class AuthorizationService {
  constructor(private readonly prisma: PrismaService) {}

  async hasPermission(input: PermissionCheck): Promise<boolean> {
    if (
      (input.scopeType === AssignmentScopeType.BUSINESS && (input.brandId || input.propertyId)) ||
      (input.scopeType === AssignmentScopeType.BRAND && (!input.brandId || input.propertyId)) ||
      (input.scopeType === AssignmentScopeType.PROPERTY && (!input.propertyId || input.brandId))
    ) {
      return false;
    }

    const assignment = await this.prisma.userAssignment.findFirst({
      where: {
        tenantId: input.tenantId,
        userId: input.userId,
        status: AssignmentStatus.ACTIVE,
        scopeType: input.scopeType,
        brandId: input.brandId ?? null,
        propertyId: input.propertyId ?? null,
        OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
        tenant: { is: { status: AccountStatus.ACTIVE } },
        ...(input.scopeType === AssignmentScopeType.PROPERTY
          ? { property: { is: { status: PropertyStatus.ACTIVE } } }
          : {}),
        membership: {
          is: {
            status: MembershipStatus.ACTIVE,
            user: { is: { status: AccountStatus.ACTIVE } },
            tenant: { is: { status: AccountStatus.ACTIVE } },
          },
        },
        role: {
          is: {
            isActive: true,
            permissions: {
              some: {
                permission: {
                  is: { key: input.permissionKey, isPlatformOnly: false },
                },
              },
            },
          },
        },
      },
      select: { id: true },
    });

    // Exact scope only. D02 inheritance/precedence remains deferred.
    return Boolean(assignment);
  }
}
