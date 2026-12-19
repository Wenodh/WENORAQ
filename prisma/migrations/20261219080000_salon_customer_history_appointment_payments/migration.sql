-- Customer-linked walk-in receipts and full appointment payment capture.
ALTER TABLE wenoraq."salon_sales" ADD COLUMN "customer_id" TEXT;
CREATE INDEX "salon_sales_tenant_id_customer_id_paid_at_idx" ON wenoraq."salon_sales"("tenant_id", "customer_id", "paid_at");
ALTER TABLE wenoraq."salon_sales"
  ADD CONSTRAINT "salon_sales_customer_fkey"
  FOREIGN KEY ("tenant_id", "customer_id")
  REFERENCES wenoraq."salon_customers"("tenant_id", "id")
  ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE TABLE wenoraq."salon_appointment_payments" (
  "id" TEXT NOT NULL,
  "tenant_id" TEXT NOT NULL,
  "appointment_id" TEXT NOT NULL,
  "receipt_number" TEXT NOT NULL,
  "amount_paise" INTEGER NOT NULL,
  "payment_method" wenoraq."SalonPaymentMethod" NOT NULL,
  "paid_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "salon_appointment_payments_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "salon_appointment_payments_amount_check" CHECK ("amount_paise" > 0),
  CONSTRAINT "salon_appointment_payments_appointment_fkey"
    FOREIGN KEY ("tenant_id", "appointment_id")
    REFERENCES wenoraq."salon_appointments"("tenant_id", "id")
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "salon_appointment_payments_tenant_fkey"
    FOREIGN KEY ("tenant_id") REFERENCES wenoraq."tenants"("id")
    ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "salon_appointment_payments_tenant_id_appointment_id_key" ON wenoraq."salon_appointment_payments"("tenant_id", "appointment_id");
CREATE UNIQUE INDEX "salon_appointment_payments_tenant_id_id_key" ON wenoraq."salon_appointment_payments"("tenant_id", "id");
CREATE UNIQUE INDEX "salon_appointment_payments_tenant_id_receipt_number_key" ON wenoraq."salon_appointment_payments"("tenant_id", "receipt_number");
CREATE INDEX "salon_appointment_payments_tenant_id_paid_at_idx" ON wenoraq."salon_appointment_payments"("tenant_id", "paid_at");

ALTER TABLE wenoraq."salon_appointment_payments" ENABLE ROW LEVEL SECURITY;
CREATE POLICY "salon_appointment_payments_tenant_read" ON wenoraq."salon_appointment_payments"
  FOR SELECT TO authenticated USING (wenoraq.has_active_tenant_membership(tenant_id));
