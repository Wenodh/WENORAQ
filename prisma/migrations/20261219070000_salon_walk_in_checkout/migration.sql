-- Walk-in checkout and paid receipt snapshots; isolated to the WENORAQ schema.
CREATE TYPE wenoraq."SalonPaymentMethod" AS ENUM ('CASH', 'UPI', 'CARD');
CREATE TABLE wenoraq."salon_sales" (
  "id" TEXT NOT NULL, "tenant_id" TEXT NOT NULL, "receipt_number" TEXT NOT NULL,
  "customer_name" TEXT, "customer_phone" TEXT, "total_paise" INTEGER NOT NULL,
  "payment_method" wenoraq."SalonPaymentMethod" NOT NULL,
  "paid_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "salon_sales_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "salon_sales_total_check" CHECK ("total_paise" > 0),
  CONSTRAINT "salon_sales_tenant_fkey" FOREIGN KEY ("tenant_id") REFERENCES wenoraq."tenants"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "salon_sales_tenant_id_id_key" ON wenoraq."salon_sales"("tenant_id", "id");
CREATE UNIQUE INDEX "salon_sales_tenant_id_receipt_number_key" ON wenoraq."salon_sales"("tenant_id", "receipt_number");
CREATE INDEX "salon_sales_tenant_id_paid_at_idx" ON wenoraq."salon_sales"("tenant_id", "paid_at");
CREATE TABLE wenoraq."salon_sale_items" (
  "id" TEXT NOT NULL, "tenant_id" TEXT NOT NULL, "sale_id" TEXT NOT NULL,
  "service_name" TEXT NOT NULL, "staff_name" TEXT, "quantity" INTEGER NOT NULL,
  "unit_price_paise" INTEGER NOT NULL, "line_total_paise" INTEGER NOT NULL,
  CONSTRAINT "salon_sale_items_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "salon_sale_items_quantity_check" CHECK ("quantity" > 0),
  CONSTRAINT "salon_sale_items_price_check" CHECK ("unit_price_paise" >= 0 AND "line_total_paise" >= 0),
  CONSTRAINT "salon_sale_items_sale_fkey" FOREIGN KEY ("tenant_id", "sale_id") REFERENCES wenoraq."salon_sales"("tenant_id", "id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "salon_sale_items_tenant_id_sale_id_idx" ON wenoraq."salon_sale_items"("tenant_id", "sale_id");

-- Ensure the membership predicate also exists on fresh installs. This touches only wenoraq.
CREATE OR REPLACE FUNCTION wenoraq.has_active_tenant_membership(target_tenant_id TEXT)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = wenoraq, pg_temp
AS $
  SELECT EXISTS (
    SELECT 1
    FROM wenoraq.tenant_memberships membership
    JOIN wenoraq.users account ON account.id = membership.user_id
    WHERE membership.tenant_id = target_tenant_id
      AND membership.status = 'ACTIVE'
      AND account.auth_subject = auth.uid()::TEXT
  );
$;

-- Keep the same tenant-membership read boundary used by the other WENORAQ tables.
ALTER TABLE wenoraq."salon_sales" ENABLE ROW LEVEL SECURITY;
ALTER TABLE wenoraq."salon_sale_items" ENABLE ROW LEVEL SECURITY;
CREATE POLICY "salon_sales_tenant_read" ON wenoraq."salon_sales"
  FOR SELECT TO authenticated USING (wenoraq.has_active_tenant_membership(tenant_id));
CREATE POLICY "salon_sale_items_tenant_read" ON wenoraq."salon_sale_items"
  FOR SELECT TO authenticated USING (wenoraq.has_active_tenant_membership(tenant_id));
