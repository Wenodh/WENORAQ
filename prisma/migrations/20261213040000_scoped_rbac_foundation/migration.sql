-- D02/D03 scoped assignment and RBAC foundation.
-- Permission catalogue and scope inheritance remain deliberately unseeded/deferred.
CREATE TYPE wenoraq."AssignmentScopeType" AS ENUM ('BUSINESS', 'BRAND', 'PROPERTY');
CREATE TYPE wenoraq."AssignmentStatus" AS ENUM ('ACTIVE', 'SUSPENDED', 'REVOKED');
CREATE TYPE wenoraq."RoleKind" AS ENUM ('PREDEFINED', 'CUSTOM');

CREATE TABLE wenoraq."roles" (
  "id" TEXT NOT NULL,
  "tenant_id" TEXT NOT NULL,
  "key" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "description" TEXT,
  "kind" wenoraq."RoleKind" NOT NULL DEFAULT 'CUSTOM',
  "is_active" BOOLEAN NOT NULL DEFAULT TRUE,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL,
  CONSTRAINT "roles_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "roles_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES wenoraq."tenants"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "roles_tenant_id_id_key" ON wenoraq."roles"("tenant_id", "id");
CREATE UNIQUE INDEX "roles_tenant_id_key_key" ON wenoraq."roles"("tenant_id", "key");
CREATE INDEX "roles_tenant_id_is_active_idx" ON wenoraq."roles"("tenant_id", "is_active");

CREATE TABLE wenoraq."permissions" (
  "id" TEXT NOT NULL,
  "key" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "description" TEXT,
  "module" TEXT NOT NULL,
  "is_platform_only" BOOLEAN NOT NULL DEFAULT FALSE,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "permissions_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "permissions_key_key" ON wenoraq."permissions"("key");

CREATE TABLE wenoraq."role_permissions" (
  "tenant_id" TEXT NOT NULL,
  "role_id" TEXT NOT NULL,
  "permission_id" TEXT NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "role_permissions_pkey" PRIMARY KEY ("tenant_id", "role_id", "permission_id"),
  CONSTRAINT "role_permissions_role_fkey" FOREIGN KEY ("tenant_id", "role_id") REFERENCES wenoraq."roles"("tenant_id", "id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "role_permissions_permission_fkey" FOREIGN KEY ("permission_id") REFERENCES wenoraq."permissions"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "role_permissions_permission_id_idx" ON wenoraq."role_permissions"("permission_id");

CREATE TABLE wenoraq."user_assignments" (
  "id" TEXT NOT NULL,
  "tenant_id" TEXT NOT NULL,
  "user_id" TEXT NOT NULL,
  "role_id" TEXT NOT NULL,
  "scope_type" wenoraq."AssignmentScopeType" NOT NULL,
  "brand_tenant_id" TEXT,
  "brand_id" TEXT,
  "property_tenant_id" TEXT,
  "property_id" TEXT,
  "status" wenoraq."AssignmentStatus" NOT NULL DEFAULT 'ACTIVE',
  "expires_at" TIMESTAMPTZ(6),
  "created_by_user_id" TEXT,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL,
  CONSTRAINT "user_assignments_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "user_assignments_scope_shape_check" CHECK (
    ("scope_type" = 'BUSINESS' AND "brand_tenant_id" IS NULL AND "brand_id" IS NULL AND "property_tenant_id" IS NULL AND "property_id" IS NULL)
    OR ("scope_type" = 'BRAND' AND "brand_tenant_id" = "tenant_id" AND "brand_id" IS NOT NULL AND "property_tenant_id" IS NULL AND "property_id" IS NULL)
    OR ("scope_type" = 'PROPERTY' AND "brand_tenant_id" IS NULL AND "brand_id" IS NULL AND "property_tenant_id" = "tenant_id" AND "property_id" IS NOT NULL)
  ),
  CONSTRAINT "user_assignments_tenant_fkey" FOREIGN KEY ("tenant_id") REFERENCES wenoraq."tenants"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "user_assignments_user_fkey" FOREIGN KEY ("user_id") REFERENCES wenoraq."users"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "user_assignments_membership_fkey" FOREIGN KEY ("tenant_id", "user_id") REFERENCES wenoraq."tenant_memberships"("tenant_id", "user_id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "user_assignments_role_fkey" FOREIGN KEY ("tenant_id", "role_id") REFERENCES wenoraq."roles"("tenant_id", "id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "user_assignments_brand_fkey" FOREIGN KEY ("brand_tenant_id", "brand_id") REFERENCES wenoraq."brands"("tenant_id", "id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "user_assignments_property_fkey" FOREIGN KEY ("property_tenant_id", "property_id") REFERENCES wenoraq."properties"("tenant_id", "id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "user_assignments_creator_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES wenoraq."users"("id") ON DELETE SET NULL ON UPDATE CASCADE
);
CREATE INDEX "user_assignments_tenant_id_user_id_status_idx" ON wenoraq."user_assignments"("tenant_id", "user_id", "status");
CREATE INDEX "user_assignments_tenant_id_scope_type_brand_id_property_id_status_idx" ON wenoraq."user_assignments"("tenant_id", "scope_type", "brand_id", "property_id", "status");
CREATE INDEX "user_assignments_tenant_id_role_id_status_idx" ON wenoraq."user_assignments"("tenant_id", "role_id", "status");

-- PostgreSQL UNIQUE treats NULL values as distinct. Coalesce nullable scope IDs
-- so a user cannot receive duplicate active rows for the same exact role/scope.
CREATE UNIQUE INDEX "user_assignments_exact_scope_unique"
ON wenoraq."user_assignments" (
  "tenant_id", "user_id", "role_id", "scope_type",
  COALESCE("brand_id", ''), COALESCE("property_id", '')
)
WHERE "status" = 'ACTIVE';
