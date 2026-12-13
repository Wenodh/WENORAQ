import { strict as assert } from "node:assert";
import { test } from "node:test";
import { AssignmentScopeType, Prisma } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { AuthorizationService } from "./authorization.service";

test("checks an exact property assignment and permission", async () => {
  let captured: Prisma.UserAssignmentFindFirstArgs | undefined;
  const prisma = {
    userAssignment: {
      findFirst: async (args: Prisma.UserAssignmentFindFirstArgs) => { captured = args; return { id: "assignment-1" }; },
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
  assert.ok(captured);
  const query = JSON.stringify(captured);
  assert.match(query, /"scopeType":"PROPERTY"/);
  assert.match(query, /"propertyId":"property-1"/);
  assert.match(query, /"isPlatformOnly":false/);
  assert.match(query, /"isActive":true/);
  assert.match(query, /"status":"ACTIVE"/);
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
      findFirst: async (args: Prisma.UserAssignmentFindFirstArgs) => {
        requestedScope = args.where?.scopeType;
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
