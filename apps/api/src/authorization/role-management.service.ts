import {
  BadRequestException,
  ForbiddenException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import {
  AccountStatus,
  AssignmentScopeType,
  AssignmentStatus,
  MembershipStatus,
  Permission,
  Prisma,
  RoleKind,
} from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { AuthorizationService } from "./authorization.service";

const ROLE_MANAGEMENT_PERMISSION = "access.roles.manage";

export interface RoleScope {
  tenantId: string;
  scopeType: AssignmentScopeType;
  brandId?: string;
  propertyId?: string;
}

interface ActorScope extends RoleScope {
  actorUserId: string;
}

@Injectable()
export class RoleManagementService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly authorization: AuthorizationService,
  ) {}

  async createCustomRole(input: {
    actorUserId: string;
    tenantId: string;
    key: string;
    name: string;
    description?: string;
  }) {
    await this.assertCanManage({
      actorUserId: input.actorUserId,
      tenantId: input.tenantId,
      scopeType: AssignmentScopeType.BUSINESS,
    });

    const key = input.key.trim().toLowerCase();
    const name = input.name.trim().replace(/\s+/g, " ");
    if (!/^[a-z][a-z0-9._-]{1,63}$/.test(key)) {
      throw new BadRequestException("Role key must be 2–64 lowercase letters, numbers, dots, underscores or hyphens.");
    }
    if (name.length < 2 || name.length > 80) {
      throw new BadRequestException("Role name must contain 2–80 characters.");
    }

    return this.prisma.$transaction(async (tx) => {
      await this.assertActiveTenant(tx, input.tenantId);
      const role = await tx.role.create({
        data: {
          tenantId: input.tenantId,
          key,
          name,
          ...(input.description?.trim() ? { description: input.description.trim() } : {}),
          kind: RoleKind.CUSTOM,
          isActive: true,
        },
      });
      await tx.auditLog.create({
        data: {
          tenantId: input.tenantId,
          actorUserId: input.actorUserId,
          action: "CUSTOM_ROLE_CREATED",
          entityType: "ROLE",
          entityId: role.id,
          metadata: { key, name },
        },
      });
      return role;
    });
  }

  async replaceRolePermissions(input: {
    actorUserId: string;
    tenantId: string;
    roleId: string;
    permissionKeys: string[];
  }) {
    await this.assertCanManage({
      actorUserId: input.actorUserId,
      tenantId: input.tenantId,
      scopeType: AssignmentScopeType.BUSINESS,
    });

    const permissionKeys = [...new Set(input.permissionKeys.map((key) => key.trim()).filter(Boolean))];
    if (permissionKeys.length !== input.permissionKeys.length) {
      throw new BadRequestException("Permission keys must be non-empty and unique.");
    }

    return this.prisma.$transaction(async (tx) => {
      const role = await tx.role.findFirst({
        where: { id: input.roleId, tenantId: input.tenantId, isActive: true },
        select: { id: true, kind: true },
      });
      if (!role) throw new NotFoundException("Role not found.");
      if (role.kind !== RoleKind.CUSTOM) {
        throw new ForbiddenException("Predefined role permissions are managed by the platform catalogue.");
      }

      const permissions: Permission[] = permissionKeys.length
        ? await tx.permission.findMany({
            where: { key: { in: permissionKeys }, isPlatformOnly: false },
          })
        : [];
      if (permissions.length !== permissionKeys.length) {
        throw new BadRequestException("One or more permissions are unknown or reserved for platform use.");
      }

      await tx.rolePermission.deleteMany({
        where: { tenantId: input.tenantId, roleId: input.roleId },
      });
      if (permissions.length) {
        await tx.rolePermission.createMany({
          data: permissions.map((permission) => ({
            tenantId: input.tenantId,
            roleId: input.roleId,
            permissionId: permission.id,
          })),
        });
      }
      await tx.auditLog.create({
        data: {
          tenantId: input.tenantId,
          actorUserId: input.actorUserId,
          action: "ROLE_PERMISSIONS_REPLACED",
          entityType: "ROLE",
          entityId: input.roleId,
          metadata: { permissionKeys },
        },
      });
      return { roleId: input.roleId, permissionKeys };
    });
  }

  async assignRole(input: {
    actorUserId: string;
    tenantId: string;
    userId: string;
    roleId: string;
    scopeType: AssignmentScopeType;
    brandId?: string;
    propertyId?: string;
    expiresAt?: Date;
  }) {
    this.assertScopeShape(input);
    await this.assertCanManage({
      actorUserId: input.actorUserId,
      tenantId: input.tenantId,
      scopeType: input.scopeType,
      ...(input.brandId ? { brandId: input.brandId } : {}),
      ...(input.propertyId ? { propertyId: input.propertyId } : {}),
    });

    if (input.expiresAt && input.expiresAt.getTime() <= Date.now()) {
      throw new BadRequestException("Assignment expiry must be in the future.");
    }

    return this.prisma.$transaction(async (tx) => {
      await this.assertActiveTenant(tx, input.tenantId);
      const [membership, role] = await Promise.all([
        tx.tenantMembership.findFirst({
          where: {
            tenantId: input.tenantId,
            userId: input.userId,
            status: MembershipStatus.ACTIVE,
            user: { is: { status: AccountStatus.ACTIVE } },
          },
          select: { id: true },
        }),
        tx.role.findFirst({
          where: { id: input.roleId, tenantId: input.tenantId, isActive: true },
          select: { id: true },
        }),
      ]);
      if (!membership) throw new NotFoundException("Active tenant membership not found.");
      if (!role) throw new NotFoundException("Active role not found.");

      if (input.scopeType === AssignmentScopeType.BRAND) {
        const brand = await tx.brand.findFirst({
          where: { id: input.brandId, tenantId: input.tenantId },
          select: { id: true },
        });
        if (!brand) throw new NotFoundException("Brand not found in this business.");
      }
      if (input.scopeType === AssignmentScopeType.PROPERTY) {
        const property = await tx.property.findFirst({
          where: {
            id: input.propertyId,
            tenantId: input.tenantId,
            status: "ACTIVE",
          },
          select: { id: true },
        });
        if (!property) throw new NotFoundException("Active property not found in this business.");
      }

      const existingAssignment = await tx.userAssignment.findFirst({
        where: {
          tenantId: input.tenantId,
          userId: input.userId,
          roleId: input.roleId,
          scopeType: input.scopeType,
          brandId: input.brandId ?? null,
          propertyId: input.propertyId ?? null,
          status: AssignmentStatus.ACTIVE,
        },
        select: { id: true, expiresAt: true },
      });
      if (existingAssignment) {
        if (!existingAssignment.expiresAt || existingAssignment.expiresAt.getTime() > Date.now()) {
          throw new ConflictException("This user already has the selected role at this exact scope.");
        }
        await tx.userAssignment.update({
          where: { id: existingAssignment.id },
          data: { status: AssignmentStatus.REVOKED },
        });
        await tx.auditLog.create({
          data: {
            tenantId: input.tenantId,
            actorUserId: input.actorUserId,
            action: "USER_ROLE_EXPIRED",
            entityType: "USER_ASSIGNMENT",
            entityId: existingAssignment.id,
            metadata: { replacementRequested: true },
          },
        });
      }

      const assignment = await tx.userAssignment.create({
        data: {
          tenantId: input.tenantId,
          userId: input.userId,
          roleId: input.roleId,
          scopeType: input.scopeType,
          brandTenantId: input.scopeType === AssignmentScopeType.BRAND ? input.tenantId : null,
          brandId: input.brandId ?? null,
          propertyTenantId: input.scopeType === AssignmentScopeType.PROPERTY ? input.tenantId : null,
          propertyId: input.propertyId ?? null,
          expiresAt: input.expiresAt,
          createdByUserId: input.actorUserId,
          status: AssignmentStatus.ACTIVE,
        },
      });
      await tx.auditLog.create({
        data: {
          tenantId: input.tenantId,
          actorUserId: input.actorUserId,
          action: "USER_ROLE_ASSIGNED",
          entityType: "USER_ASSIGNMENT",
          entityId: assignment.id,
          metadata: {
            userId: input.userId,
            roleId: input.roleId,
            scopeType: input.scopeType,
            ...(input.brandId ? { brandId: input.brandId } : {}),
            ...(input.propertyId ? { propertyId: input.propertyId } : {}),
            expiresAt: input.expiresAt?.toISOString() ?? null,
          },
        },
      });
      return assignment;
    });
  }

  async revokeAssignment(input: {
    actorUserId: string;
    tenantId: string;
    assignmentId: string;
  }) {
    return this.prisma.$transaction(async (tx) => {
      const assignment = await tx.userAssignment.findFirst({
        where: { id: input.assignmentId, tenantId: input.tenantId },
        select: {
          id: true,
          status: true,
          scopeType: true,
          brandId: true,
          propertyId: true,
        },
      });
      if (!assignment) throw new NotFoundException("Assignment not found.");
      await this.assertCanManage({
        actorUserId: input.actorUserId,
        tenantId: input.tenantId,
        scopeType: assignment.scopeType,
        ...(assignment.brandId ? { brandId: assignment.brandId } : {}),
        ...(assignment.propertyId ? { propertyId: assignment.propertyId } : {}),
      });
      if (assignment.status === AssignmentStatus.REVOKED) return assignment;

      const updated = await tx.userAssignment.update({
        where: { id: assignment.id },
        data: { status: AssignmentStatus.REVOKED },
      });
      await tx.auditLog.create({
        data: {
          tenantId: input.tenantId,
          actorUserId: input.actorUserId,
          action: "USER_ROLE_REVOKED",
          entityType: "USER_ASSIGNMENT",
          entityId: assignment.id,
          metadata: { scopeType: assignment.scopeType },
        },
      });
      return updated;
    });
  }

  private async assertCanManage(input: ActorScope): Promise<void> {
    const allowed = await this.authorization.hasPermission({
      tenantId: input.tenantId,
      userId: input.actorUserId,
      permissionKey: ROLE_MANAGEMENT_PERMISSION,
      scopeType: input.scopeType,
      ...(input.brandId ? { brandId: input.brandId } : {}),
      ...(input.propertyId ? { propertyId: input.propertyId } : {}),
    });
    if (!allowed) {
      throw new ForbiddenException("You do not have permission to manage roles or assignments at this scope.");
    }
  }

  private assertScopeShape(input: RoleScope): void {
    if (
      (input.scopeType === AssignmentScopeType.BUSINESS && (input.brandId || input.propertyId)) ||
      (input.scopeType === AssignmentScopeType.BRAND && (!input.brandId || input.propertyId)) ||
      (input.scopeType === AssignmentScopeType.PROPERTY && (!input.propertyId || input.brandId))
    ) {
      throw new BadRequestException("The scope selector does not match the requested assignment scope.");
    }
  }

  private async assertActiveTenant(tx: Prisma.TransactionClient, tenantId: string) {
    const tenant = await tx.tenant.findFirst({
      where: { id: tenantId, status: AccountStatus.ACTIVE },
      select: { id: true },
    });
    if (!tenant) throw new NotFoundException("Active business not found.");
  }
}
