-- Add the first explicit WENORAQ business verticals.
CREATE TYPE wenoraq."BusinessType" AS ENUM ('ACCOMMODATION', 'BARBER_SHOP');
ALTER TABLE wenoraq."tenants"
  ADD COLUMN "business_type" wenoraq."BusinessType" NOT NULL DEFAULT 'ACCOMMODATION';
