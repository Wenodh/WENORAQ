import { strict as assert } from "node:assert";
import { test } from "node:test";
import { ConflictException } from "@nestjs/common";
import { AccountStatus, MembershipStatus } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { TenancyService } from "./tenancy.service";

test("rejects duplicate tenant slugs", async () => {
  const prisma = {
    tenant: {
      findUnique: async () => ({ id: "tenant-existing" }),
    },
  } as unknown as PrismaService;
  const service = new TenancyService(prisma);

  await assert.rejects(
    service.onboard("user-a", {
      name: "Example Tenant",
      slug: "example-tenant",
    }),
    (error: unknown) => error instanceof ConflictException,
  );
});

test("creates tenant, active membership and audit log atomically", async () => {
  const calls: unknown[] = [];
  const tenant = {
    id: "tenant-a",
    name: "Example Tenant",
    slug: "example-tenant",
    status: AccountStatus.ACTIVE,
  };
  const tx = {
    tenant: {
      create: async (args: unknown) => {
        calls.push(["tenant.create", args]);
        return tenant;
      },
    },
    tenantMembership: {
      create: async (args: unknown) => {
        calls.push(["tenantMembership.create", args]);
        return { id: "membership-a" };
      },
    },
    auditLog: {
      create: async (args: unknown) => {
        calls.push(["auditLog.create", args]);
        return { id: "audit-a" };
      },
    },
  };
  const prisma = {
    tenant: { findUnique: async () => null },
    $transaction: async (callback: (transaction: unknown) => Promise<unknown>) =>
      callback(tx),
  } as unknown as PrismaService;
  const service = new TenancyService(prisma);

  const result = await service.onboard("user-a", {
    name: "Example Tenant",
    slug: "example-tenant",
  });

  assert.deepEqual(result, {
    ...tenant,
    membership: MembershipStatus.ACTIVE,
  });
  assert.equal(calls.length, 3);
  assert.deepEqual((calls[1] as [string, { data: { status: MembershipStatus } }])[1].data, {
    tenantId: "tenant-a",
    userId: "user-a",
    status: MembershipStatus.ACTIVE,
  });
  assert.equal((calls[2] as [string, { data: { action: string } }])[1].data.action, "TENANT_ONBOARDING_COMPLETED");
});

test("lists only active memberships for an active user and tenant", async () => {
  let query: unknown;
  const prisma = {
    tenantMembership: {
      findMany: async (args: unknown) => {
        query = args;
        return [
          {
            tenant: {
              id: "tenant-a",
              name: "Example Tenant",
              slug: "example-tenant",
              status: AccountStatus.ACTIVE,
            },
          },
        ];
      },
    },
  } as unknown as PrismaService;
  const service = new TenancyService(prisma);

  const result = await service.listForUser("user-a");

  assert.deepEqual(result, [
    {
      id: "tenant-a",
      name: "Example Tenant",
      slug: "example-tenant",
      status: AccountStatus.ACTIVE,
    },
  ]);
  assert.ok(query);
});
