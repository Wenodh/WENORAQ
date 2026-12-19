-- Add the composite unique key required by Prisma's tenant-safe one-to-one relation.
-- Replace the earlier single-column unique index without rewriting an applied migration.
DROP INDEX IF EXISTS wenoraq."salon_appointment_payments_appointment_id_key";
CREATE UNIQUE INDEX "salon_appointment_payments_tenant_id_appointment_id_key"
  ON wenoraq."salon_appointment_payments"("tenant_id", "appointment_id");
