CREATE TABLE IF NOT EXISTS food_menu_items (
  id TEXT PRIMARY KEY,
  facility_id TEXT NOT NULL REFERENCES facilities(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  meal_type TEXT NOT NULL CHECK(meal_type IN ('breakfast','lunch','supper','snack')),
  recurrence TEXT NOT NULL CHECK(recurrence IN ('daily','weekly','fortnightly','once')),
  weekdays_json TEXT NOT NULL DEFAULT '[]',
  starts_on TEXT NOT NULL,
  ends_on TEXT,
  allergens_json TEXT NOT NULL DEFAULT '[]',
  active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
  created_by TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS food_menu_items_facility_meal
  ON food_menu_items(facility_id, meal_type, active, starts_on);

CREATE TABLE IF NOT EXISTS food_orders (
  id TEXT PRIMARY KEY,
  facility_id TEXT NOT NULL REFERENCES facilities(id) ON DELETE CASCADE,
  resident_id TEXT NOT NULL REFERENCES residents(id) ON DELETE CASCADE,
  device_id TEXT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
  menu_item_id TEXT NOT NULL REFERENCES food_menu_items(id) ON DELETE RESTRICT,
  service_date TEXT NOT NULL,
  meal_type TEXT NOT NULL CHECK(meal_type IN ('breakfast','lunch','supper','snack')),
  notes TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'ordered' CHECK(status IN ('ordered','preparing','served','cancelled')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(resident_id, service_date, meal_type)
);
CREATE INDEX IF NOT EXISTS food_orders_facility_date
  ON food_orders(facility_id, service_date, meal_type, status);
