-- Operational device identity. Raw Android and installation identifiers are
-- deliberately never retained; the Worker stores keyed hashes instead.
ALTER TABLE devices ADD COLUMN serial_number TEXT;
ALTER TABLE devices ADD COLUMN manufacturer TEXT;
ALTER TABLE devices ADD COLUMN model TEXT;
ALTER TABLE devices ADD COLUMN os_version TEXT;
ALTER TABLE devices ADD COLUMN android_id_hash TEXT;
ALTER TABLE devices ADD COLUMN installation_id_hash TEXT;
ALTER TABLE devices ADD COLUMN first_activated_at TEXT;
ALTER TABLE devices ADD COLUMN last_identity_reported_at TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS devices_facility_serial
  ON devices(facility_id, serial_number)
  WHERE serial_number IS NOT NULL;

CREATE INDEX IF NOT EXISTS devices_identity_reported
  ON devices(facility_id, last_identity_reported_at);
