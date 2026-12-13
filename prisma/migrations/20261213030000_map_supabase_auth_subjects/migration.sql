-- WENORAQ identities are explicitly linked to Supabase Auth subjects.
-- Existing rows remain unlinked until an approved provisioning/linking flow runs.
ALTER TABLE wenoraq.users
  ADD COLUMN auth_subject TEXT;

CREATE UNIQUE INDEX users_auth_subject_key
  ON wenoraq.users (auth_subject);

-- Supabase Auth is the sole credential store; remove the obsolete local hash.
ALTER TABLE wenoraq.users
  DROP COLUMN password_hash;
