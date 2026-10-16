-- Reusable organisation role profiles.  The underlying portal role remains
-- the enforced access boundary; profiles provide safe, auditable onboarding
-- templates and a permission snapshot for every staff member.
CREATE TABLE IF NOT EXISTS organisation_role_profiles (
  id TEXT PRIMARY KEY,
  facility_id TEXT NOT NULL REFERENCES facilities(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  base_role TEXT NOT NULL CHECK(base_role IN ('facility_admin','facility_head','activities_lead','viewer','ward_analytics')),
  permissions_json TEXT NOT NULL DEFAULT '[]',
  active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
  created_by TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(facility_id, name)
);
CREATE INDEX IF NOT EXISTS organisation_role_profiles_facility_active
  ON organisation_role_profiles(facility_id, active, name);

ALTER TABLE facility_users ADD COLUMN role_profile_id TEXT REFERENCES organisation_role_profiles(id) ON DELETE SET NULL;
ALTER TABLE facility_users ADD COLUMN permission_snapshot_json TEXT NOT NULL DEFAULT '[]';
