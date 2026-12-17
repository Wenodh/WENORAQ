-- Tenant-scoped data foundation for the barber shop / salon MVP.
CREATE TYPE wenoraq."SalonAppointmentStatus" AS ENUM ('SCHEDULED', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'NO_SHOW');

CREATE TABLE wenoraq."salon_services" (
  "id" TEXT NOT NULL,
  "tenant_id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "description" TEXT,
  "duration_minutes" INTEGER NOT NULL,
  "price_paise" INTEGER NOT NULL,
  "is_active" BOOLEAN NOT NULL DEFAULT TRUE,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL,
  CONSTRAINT "salon_services_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "salon_services_duration_check" CHECK ("duration_minutes" > 0),
  CONSTRAINT "salon_services_price_check" CHECK ("price_paise" >= 0),
  CONSTRAINT "salon_services_tenant_fkey" FOREIGN KEY ("tenant_id") REFERENCES wenoraq."tenants"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "salon_services_tenant_id_id_key" ON wenoraq."salon_services"("tenant_id", "id");
CREATE INDEX "salon_services_tenant_id_is_active_name_idx" ON wenoraq."salon_services"("tenant_id", "is_active", "name");

CREATE TABLE wenoraq."salon_staff" (
  "id" TEXT NOT NULL,
  "tenant_id" TEXT NOT NULL,
  "display_name" TEXT NOT NULL,
  "phone" TEXT,
  "is_active" BOOLEAN NOT NULL DEFAULT TRUE,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL,
  CONSTRAINT "salon_staff_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "salon_staff_tenant_fkey" FOREIGN KEY ("tenant_id") REFERENCES wenoraq."tenants"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "salon_staff_tenant_id_id_key" ON wenoraq."salon_staff"("tenant_id", "id");
CREATE INDEX "salon_staff_tenant_id_is_active_display_name_idx" ON wenoraq."salon_staff"("tenant_id", "is_active", "display_name");

CREATE TABLE wenoraq."salon_customers" (
  "id" TEXT NOT NULL,
  "tenant_id" TEXT NOT NULL,
  "full_name" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "email" TEXT,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL,
  CONSTRAINT "salon_customers_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "salon_customers_tenant_fkey" FOREIGN KEY ("tenant_id") REFERENCES wenoraq."tenants"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "salon_customers_tenant_id_id_key" ON wenoraq."salon_customers"("tenant_id", "id");
CREATE UNIQUE INDEX "salon_customers_tenant_id_phone_key" ON wenoraq."salon_customers"("tenant_id", "phone");
CREATE INDEX "salon_customers_tenant_id_full_name_idx" ON wenoraq."salon_customers"("tenant_id", "full_name");

CREATE TABLE wenoraq."salon_appointments" (
  "id" TEXT NOT NULL,
  "tenant_id" TEXT NOT NULL,
  "service_id" TEXT NOT NULL,
  "staff_id" TEXT NOT NULL,
  "customer_id" TEXT NOT NULL,
  "starts_at" TIMESTAMPTZ(6) NOT NULL,
  "ends_at" TIMESTAMPTZ(6) NOT NULL,
  "status" wenoraq."SalonAppointmentStatus" NOT NULL DEFAULT 'SCHEDULED',
  "price_paise" INTEGER NOT NULL,
  "customer_note" TEXT,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL,
  CONSTRAINT "salon_appointments_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "salon_appointments_time_check" CHECK ("ends_at" > "starts_at"),
  CONSTRAINT "salon_appointments_price_check" CHECK ("price_paise" >= 0),
  CONSTRAINT "salon_appointments_tenant_fkey" FOREIGN KEY ("tenant_id") REFERENCES wenoraq."tenants"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "salon_appointments_service_fkey" FOREIGN KEY ("tenant_id", "service_id") REFERENCES wenoraq."salon_services"("tenant_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "salon_appointments_staff_fkey" FOREIGN KEY ("tenant_id", "staff_id") REFERENCES wenoraq."salon_staff"("tenant_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "salon_appointments_customer_fkey" FOREIGN KEY ("tenant_id", "customer_id") REFERENCES wenoraq."salon_customers"("tenant_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "salon_appointments_tenant_id_id_key" ON wenoraq."salon_appointments"("tenant_id", "id");
CREATE INDEX "salon_appointments_tenant_id_starts_at_status_idx" ON wenoraq."salon_appointments"("tenant_id", "starts_at", "status");
CREATE INDEX "salon_appointments_tenant_id_staff_id_starts_at_ends_at_idx" ON wenoraq."salon_appointments"("tenant_id", "staff_id", "starts_at", "ends_at");
CREATE INDEX "salon_appointments_tenant_id_customer_id_starts_at_idx" ON wenoraq."salon_appointments"("tenant_id", "customer_id", "starts_at");
