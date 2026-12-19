-- Tenant-scoped barber shop expense records for daily cash reconciliation.
CREATE TABLE wenoraq."salon_expenses" (
  "id" TEXT NOT NULL,
  "tenant_id" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "amount_paise" INTEGER NOT NULL,
  "payment_method" wenoraq."SalonPaymentMethod",
  "incurred_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "salon_expenses_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "salon_expenses_amount_check" CHECK ("amount_paise" > 0),
  CONSTRAINT "salon_expenses_tenant_fkey" FOREIGN KEY ("tenant_id")
    REFERENCES wenoraq."tenants"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "salon_expenses_tenant_id_id_key" ON wenoraq."salon_expenses"("tenant_id", "id");
CREATE INDEX "salon_expenses_tenant_id_incurred_at_idx" ON wenoraq."salon_expenses"("tenant_id", "incurred_at");
ALTER TABLE wenoraq."salon_expenses" ENABLE ROW LEVEL SECURITY;
CREATE POLICY "salon_expenses_tenant_read" ON wenoraq."salon_expenses"
  FOR SELECT TO authenticated USING (wenoraq.has_active_tenant_membership(tenant_id));
