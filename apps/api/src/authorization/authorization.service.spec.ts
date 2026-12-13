import { strict as assert } from "node:assert";
import { test } from "node:test";
import { AssignmentScopeType } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { AuthorizationService } from "./authorization.service";

test("checks an exact property assignment and permission", async () => {
  let captured: any;
  const prisma = {
    userAssignment: {
      findFirst: async (args: any) => { captured = args; return { id: "assignment-1" }; },
    },
  } as unknown as PrismaService;
  const service = new AuthorizationService(prisma);

  assert.equal(await service.hasPermission({
    tenantId: "tenant-1",
    userId: "user-1",
    permissionKey: "residents.view",
    scopeType: AssignmentScopeType.PROPERTY,
    propertyId: "property-1",
  }), true);
  assert.equal(captured.where.scopeType, AssignmentScopeType.PROPERTY);
  assert.equal(captured.where.propertyId, "property-1");
  assert.equal(captured.where.brandId, null);
  assert.equal(captured.where.role.is.isActive, true);
  assert.equal(captured.where.role.is.permissions.some.permission.is.isPlatformOnly, false);
});

test("denies when no exact active assignment exists", async () => {
  const prisma = {
    userAssignment: { findFirst: async () => null },
  } as unknown as PrismaService;
  const service = new AuthorizationService(prisma);
  assert.equal(await service.hasPermission({
    tenantId: "tenant-1",
    userId: "user-1",
    permissionKey: "residents.view",
    scopeType: AssignmentScopeType.BUSINESS,
  }), false);
});

test("rejects malformed scope selectors before querying", async () => {
  let queried = false;
  const prisma = {
    userAssignment: { findFirst: async () => { queried = true; return { id: "assignment-1" }; } },
  } as unknown as PrismaService;
  const service = new AuthorizationService(prisma);
  assert.equal(await service.hasPermission({
    tenantId: "tenant-1",
    userId: "user-1",
    permissionKey: "residents.view",
    scopeType: AssignmentScopeType.BRAND,
  }), false);
  assert.equal(queried, false);
});

test("does not inherit a business permission into a property scope", async () => {
  let requestedScope: unknown;
  const prisma = {
    userAssignment: {
      findFirst: async (args: any) => {
        requestedScope = args.where.scopeType;
        return null;
      },
    },
  } as unknown as PrismaService;
  const service = new AuthorizationService(prisma);
  assert.equal(await service.hasPermission({
    tenantId: "tenant-1",
    userId: "user-1",
    permissionKey: "residents.view",
    scopeType: AssignmentScopeType.PROPERTY,
    propertyId: "property-1",
  }), false);
  assert.equal(requestedScope, AssignmentScopeType.PROPERTY);
});
