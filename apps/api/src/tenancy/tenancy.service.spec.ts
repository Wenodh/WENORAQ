import { strict as assert } from "node:assert";
import { test } from "node:test";
import { ConflictException } from "@nestjs/common";
import { AccountStatus, MembershipStatus } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { TenancyService } from "./tenancy.service";

test("rejects an existing tenant slug", async () => {
  const prisma = { tenant: { findUnique: async () => ({ id: "existing" }) } } as unknown as PrismaService;
  const service = new TenancyService(prisma);
  await assert.rejects(
    service.onboard("user-1", { name: "Example", slug: "example" }),
    (error: unknown) => error instanceof ConflictException,
  );
});

test("creates tenant, membership and audit event in one transaction", async () => {
  const calls: string[] = [];
  const tenant = { id: "tenant-1", name: "Example", slug: "example", status: AccountStatus.ACTIVE };
  const tx = {
    tenant: { create: async () => { calls.push("tenant"); return tenant; } },
    tenantMembership: { create: async () => { calls.push("membership"); return {}; } },
    auditLog: { create: async () => { calls.push("audit"); return {}; } },
  };
  const prisma = {
    tenant: { findUnique: async () => null },
    $transaction: async (callback: (client: typeof tx) => Promise<unknown>) => callback(tx),
  } as unknown as PrismaService;
  const result = await new TenancyService(prisma).onboard("user-1", {
    name: "Example", slug: "example",
  });
  assert.deepEqual(calls, ["tenant", "membership", "audit"]);
  assert.deepEqual(result, { ...tenant, membership: MembershipStatus.ACTIVE });
});

test("lists only active memberships belonging to active users and tenants", async () => {
  let query: unknown;
  const prisma = {
    tenantMembership: {
      findMany: async (args: unknown) => {
        query = args;
        return [{ tenant: { id: "tenant-1", name: "Example", slug: "example", status: AccountStatus.ACTIVE } }];
      },
    },
  } as unknown as PrismaService;
  const result = await new TenancyService(prisma).listForUser("user-1");
  assert.equal(result.length, 1);
  assert.match(JSON.stringify(query), /"status":"ACTIVE"/);
});
