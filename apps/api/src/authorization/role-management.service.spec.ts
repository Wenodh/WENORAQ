import { strict as assert } from "node:assert";
import { test } from "node:test";
import { BadRequestException, ForbiddenException } from "@nestjs/common";
import { AssignmentScopeType, RoleKind } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { AuthorizationService } from "./authorization.service";
import { RoleManagementService } from "./role-management.service";

test("does not create custom roles without the scoped management permission", async () => {
  let transactionStarted = false;
  const prisma = {
    $transaction: async () => { transactionStarted = true; },
  } as unknown as PrismaService;
  const authorization = {
    hasPermission: async () => false,
  } as unknown as AuthorizationService;
  const service = new RoleManagementService(prisma, authorization);

  await assert.rejects(
    service.createCustomRole({
      actorUserId: "actor-1",
      tenantId: "tenant-1",
      key: "assistant-warden",
      name: "Assistant Warden",
    }),
    (error: unknown) => error instanceof ForbiddenException,
  );
  assert.equal(transactionStarted, false);
});

test("creates a brand assignment with tenant-bound scope keys and audit history", async () => {
  let createdAssignment: Record<string, unknown> | undefined;
  let auditAction: string | undefined;
  let checkedScope: AssignmentScopeType | undefined;
  const tx = {
    tenant: { findFirst: async () => ({ id: "tenant-1" }) },
    tenantMembership: { findFirst: async () => ({ id: "membership-1" }) },
    role: { findFirst: async () => ({ id: "role-1" }) },
    brand: { findFirst: async () => ({ id: "brand-1" }) },
    userAssignment: {
      findFirst: async () => null,
      create: async ({ data }: { data: Record<string, unknown> }) => {
        createdAssignment = data;
        return { id: "assignment-1", ...data };
      },
    },
    auditLog: {
      create: async ({ data }: { data: { action: string } }) => {
        auditAction = data.action;
        return data;
      },
    },
  };
  const prisma = {
    $transaction: async (callback: (client: typeof tx) => Promise<unknown>) => callback(tx),
  } as unknown as PrismaService;
  const authorization = {
    hasPermission: async (input: { scopeType: AssignmentScopeType }) => {
      checkedScope = input.scopeType;
      return true;
    },
  } as unknown as AuthorizationService;
  const service = new RoleManagementService(prisma, authorization);

  await service.assignRole({
    actorUserId: "actor-1",
    tenantId: "tenant-1",
    userId: "user-2",
    roleId: "role-1",
    scopeType: AssignmentScopeType.BRAND,
    brandId: "brand-1",
  });

  assert.equal(checkedScope, AssignmentScopeType.BRAND);
  assert.equal(createdAssignment?.brandTenantId, "tenant-1");
  assert.equal(createdAssignment?.brandId, "brand-1");
  assert.equal(createdAssignment?.propertyTenantId, null);
  assert.equal(createdAssignment?.propertyId, null);
  assert.equal(auditAction, "USER_ROLE_ASSIGNED");
});

test("rejects platform-only or unknown permission keys for tenant custom roles", async () => {
  let replaced = false;
  const tx = {
    role: { findFirst: async () => ({ id: "role-1", kind: RoleKind.CUSTOM }) },
    permission: { findMany: async () => [] },
    rolePermission: { deleteMany: async () => { replaced = true; } },
    auditLog: { create: async () => undefined },
  };
  const prisma = {
    $transaction: async (callback: (client: typeof tx) => Promise<unknown>) => callback(tx),
  } as unknown as PrismaService;
  const authorization = {
    hasPermission: async () => true,
  } as unknown as AuthorizationService;
  const service = new RoleManagementService(prisma, authorization);

  await assert.rejects(
    service.replaceRolePermissions({
      actorUserId: "actor-1",
      tenantId: "tenant-1",
      roleId: "role-1",
      permissionKeys: ["platform.superuser"],
    }),
    (error: unknown) => error instanceof BadRequestException,
  );
  assert.equal(replaced, false);
});

test("rejects malformed assignment scope before authorization or database access", async () => {
  let checked = false;
  const prisma = {} as unknown as PrismaService;
  const authorization = {
    hasPermission: async () => { checked = true; return true; },
  } as unknown as AuthorizationService;
  const service = new RoleManagementService(prisma, authorization);

  await assert.rejects(
    service.assignRole({
      actorUserId: "actor-1",
      tenantId: "tenant-1",
      userId: "user-2",
      roleId: "role-1",
      scopeType: AssignmentScopeType.PROPERTY,
      brandId: "brand-1",
    }),
    (error: unknown) => error instanceof BadRequestException,
  );
  assert.equal(checked, false);
});
