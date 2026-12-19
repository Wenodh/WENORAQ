import { strict as assert } from "node:assert";
import { test } from "node:test";
import { ConflictException } from "@nestjs/common";
import { BusinessType } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { OnboardingService } from "./onboarding.service";

type PriorMembership = {
  id: string;
  status: string;
  tenant: { id: string; name: string; slug: string; status: string };
};
type MockUser = {
  id: string;
  status: string;
  memberships: PriorMembership[];
};
type MockTx = {
  user: { create: (args: { data: Record<string, unknown> }) => Promise<Record<string, unknown>> };
  tenant: { create: (args: { data: Record<string, unknown> }) => Promise<Record<string, unknown>> };
  tenantMembership: { create: (args: { data: Record<string, unknown> }) => Promise<Record<string, unknown>> };
  salonService: { createMany: (args: { data: Record<string, unknown>[] }) => Promise<{ count: number }> };
  role: { create: (args: { data: Record<string, unknown> }) => Promise<Record<string, unknown>> };
  permission: { upsert: (args: { where: Record<string, unknown>; update: Record<string, unknown>; create: Record<string, unknown> }) => Promise<Record<string, unknown>> };
  rolePermission: { create: (args: { data: Record<string, unknown> }) => Promise<Record<string, unknown>> };
  userAssignment: { create: (args: { data: Record<string, unknown> }) => Promise<Record<string, unknown>> };
  auditLog: { create: (args: { data: Record<string, unknown> }) => Promise<Record<string, unknown>> };
};

function prismaMock(options: {
  findUnique?: () => Promise<MockUser | null>;
  transaction?: (callback: (tx: MockTx) => Promise<unknown>) => Promise<unknown>;
} = {}): PrismaService {
  const defaultTransaction = (callback: (tx: MockTx) => Promise<unknown>) =>
    callback({
      user: { create: async ({ data }) => ({ id: "user-1", ...data }) },
      tenant: { create: async ({ data }) => ({ id: "tenant-1", ...data }) },
      tenantMembership: { create: async ({ data }) => ({ id: "membership-1", ...data }) },
      salonService: { createMany: async ({ data }) => ({ count: data.length }) },
      role: { create: async ({ data }) => ({ id: "role-1", ...data }) },
      permission: { upsert: async () => ({ id: "permission-1" }) },
      rolePermission: { create: async () => ({}) },
      userAssignment: { create: async () => ({}) },
      auditLog: { create: async () => ({ id: "audit-1" }) },
    });
  return {
    user: { findUnique: options.findUnique ?? (async () => null) },
    $transaction: options.transaction ?? defaultTransaction,
  } as unknown as PrismaService;
}

test("creates an internal user, business, active membership and audit event atomically", async () => {
  const calls: string[] = [];
  const prisma = prismaMock({
    transaction: (callback) => callback({
      user: { create: async ({ data }) => { calls.push("user"); return { id: "user-1", ...data }; } },
      tenant: { create: async ({ data }) => { calls.push("tenant"); return { id: "tenant-1", ...data }; } },
      tenantMembership: { create: async ({ data }) => { calls.push("membership"); return { id: "membership-1", ...data }; } },
      salonService: { createMany: async ({ data }) => { calls.push("starter-services"); assert.equal(data.length, 5); assert.equal(data[0].pricePaise, 25000); return { count: data.length }; } },
      role: { create: async ({ data }) => { calls.push("owner-role"); return { id: "role-1", ...data }; } },
      permission: { upsert: async () => { calls.push("owner-permission"); return { id: "permission-1" }; } },
      rolePermission: { create: async () => { calls.push("role-permission"); return {}; } },
      userAssignment: { create: async () => { calls.push("owner-assignment"); return {}; } },
      auditLog: { create: async () => { calls.push("audit"); return { id: "audit-1" }; } },
    }),
  });
  const service = new OnboardingService(prisma);
  const result = await service.createFirstBusiness(
    { authSubject: "verified-auth-id", email: "owner@example.com" },
    "  Acme   Living  ",
    BusinessType.BARBER_SHOP,
  );

  assert.deepEqual(calls, ["user", "tenant", "starter-services", "membership", "owner-role", "owner-permission", "role-permission", "owner-assignment", "audit"]);
  assert.equal(result.tenant.slug, "acme-living");
  assert.equal(result.tenant.businessType, BusinessType.BARBER_SHOP);
  assert.equal(result.membership.status, "ACTIVE");
  assert.equal(result.alreadyCreated, false);
});

test("does not create a second business on a retry for the same slug", async () => {
  const prior: PriorMembership = {
    id: "membership-1",
    status: "ACTIVE",
    tenant: { id: "tenant-1", name: "Acme Living", slug: "acme-living", status: "ACTIVE" },
  };
  const prisma = prismaMock({
    findUnique: async () => ({ id: "user-1", status: "ACTIVE", memberships: [prior] }),
  });
  const service = new OnboardingService(prisma);
  const result = await service.createFirstBusiness({ authSubject: "verified-auth-id" }, "Acme Living");
  assert.equal(result.alreadyCreated, true);
  assert.equal(result.tenant.id, "tenant-1");
});

test("rejects an account that already belongs to a different business", async () => {
  const prisma = prismaMock({
    findUnique: async () => ({
      id: "user-1",
      status: "ACTIVE",
      memberships: [{ id: "membership-1", status: "ACTIVE", tenant: { id: "tenant-1", name: "Existing", slug: "existing-business", status: "ACTIVE" } }],
    }),
  });
  const service = new OnboardingService(prisma);
  await assert.rejects(
    service.createFirstBusiness({ authSubject: "verified-auth-id" }, "Another Business"),
    (error: unknown) => error instanceof ConflictException,
  );
});
