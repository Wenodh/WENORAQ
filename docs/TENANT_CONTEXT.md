# Tenant context and request isolation

**Status:** Tenant membership resolution is implemented as a reusable NestJS guard. Authentication, scoped roles/permissions and PostgreSQL RLS enforcement remain separate work and are not yet complete.

## Request contract

The future access-token guard must authenticate the request and attach a verified principal:

```ts
request.user = { sub: verifiedUserId };
```

Tenant-protected controllers then compose guards in this order:

```ts
@UseGuards(AccessTokenGuard, TenantContextGuard)
@Controller("properties")
export class PropertiesController {
  @Get()
  list(@CurrentTenantId() tenantId: string) {
    return this.propertiesService.listForTenant(tenantId);
  }
}
```

The client may send `x-tenant-id` to select among tenants the user belongs to. This value is untrusted input, not an authorization claim. `TenantContextGuard` requires a verified `request.user.sub`, then checks that the user, tenant and membership are all active in the database. It attaches the tenant ID to the request only after the membership query succeeds. Unknown tenants and non-members receive the same forbidden response.

## Required controls before tenant data endpoints

- Implement the access-token authentication guard; never synthesize `request.user` from request headers or body fields.
- Add brand/property scope assignments and role/permission checks in accordance with D02 and D03. Active tenant membership alone does not grant every property or action.
- Require every tenant-owned query and mutation to use the resolved tenant context; never accept tenant IDs from DTOs as proof of access.
- Implement transaction-local database context and tenant-aware RLS policies, then use a non-owner, least-privilege application database role. A superuser/owner connection bypasses RLS and is not an acceptable production enforcement boundary.
- Test cross-tenant reads, writes, guessed IDs, nested relations, exports, jobs, file access and realtime paths.
- Apply the same authorization services to REST and GraphQL.

## Current boundary

The guard does not authenticate users, create sessions, assign roles, check property scope, set PostgreSQL session variables, or enable RLS. Do not expose tenant-owned endpoints until the remaining controls are implemented and tested.
