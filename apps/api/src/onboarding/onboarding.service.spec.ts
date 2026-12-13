import { strict as assert } from "node:assert";
import { test } from "node:test";
import { OnboardingService } from "./onboarding.service";

function prismaMock(overrides: Record<string, unknown> = {}) {
  return {
    user: { findUnique: async () => null },
    $transaction: async (callback: (tx: Record<string, any>) => Promise<unknown>) =>
      callback({
        user: { create: async ({ data }: any) => ({ id: "user-1", ...data }) },
        tenant: { create: async ({ data }: any) => ({ id: "tenant-1", ...data }) },
        tenantMembership: { create: async ({ data }: any) => ({ id: "membership-1", ...data }) },
        auditLog: { create: async () => ({ id: "audit-1" }) },
      }),
    ...overrides,
  } as any;
}

test("creates an internal user, business, active membership and audit event atomically", async () => {
  const calls: string[] = [];
  const prisma = prismaMock({
    $transaction: async (callback: (tx: Record<string, any>) => Promise<unknown>) =>
      callback({
        user: { create: async ({ data }: any) => { calls.push("user"); return { id: "user-1", ...data }; } },
        tenant: { create: async ({ data }: any) => { calls.push("tenant"); return { id: "tenant-1", ...data }; } },
        tenantMembership: { create: async ({ data }: any) => { calls.push("membership"); return { id: "membership-1", ...data }; } },
        auditLog: { create: async () => { calls.push("audit"); return { id: "audit-1" }; } },
      }),
  });
  const service = new OnboardingService(prisma);
  const result = await service.createFirstBusiness(
    { authSubject: "verified-auth-id", email: "owner@example.com" },
    "  Acme   Living  ",
  );

  assert.deepEqual(calls, ["user", "tenant", "membership", "audit"]);
  assert.equal(result.tenant.slug, "acme-living");
  assert.equal(result.membership.status, "ACTIVE");
  assert.equal(result.alreadyCreated, false);
});

test("does not create a second business on a retry for the same slug", async () => {
  const prior = {
    id: "membership-1",
    tenant: { id: "tenant-1", name: "Acme Living", slug: "acme-living" },
  };
  const prisma = prismaMock({
    user: { findUnique: async () => ({ id: "user-1", status: "ACTIVE", memberships: [prior] }) },
  });
  const service = new OnboardingService(prisma);
  const result = await service.createFirstBusiness({ authSubject: "verified-auth-id" }, "Acme Living");
  assert.equal(result.alreadyCreated, true);
  assert.equal(result.tenant.id, "tenant-1");
});

test("rejects an account that already belongs to a different business", async () => {
  const prisma = prismaMock({
    user: { findUnique: async () => ({
      id: "user-1",
      status: "ACTIVE",
      memberships: [{ tenant: { id: "tenant-1", slug: "existing-business" } }],
    }) },
  });
  const service = new OnboardingService(prisma);
  await assert.rejects(
    service.createFirstBusiness({ authSubject: "verified-auth-id" }, "Another Business"),
    /already belongs to a business/,
  );
});
