-- ============================================================
-- AquaFacture — Supabase Database Setup Script
-- Run this ONCE in your Supabase SQL Editor
-- ============================================================

-- 1. Subscribers Table
CREATE TABLE IF NOT EXISTS subscribers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  registration_date DATE NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('Active', 'Inactive')),
  meter_id TEXT NOT NULL,
  tariff TEXT NOT NULL CHECK (tariff IN ('Standard', 'Industrial')),
  prev_index NUMERIC NOT NULL DEFAULT 0
);

-- 2. Readings Table
CREATE TABLE IF NOT EXISTS readings (
  id TEXT PRIMARY KEY,
  subscriber_id TEXT REFERENCES subscribers(id) ON DELETE CASCADE,
  subscriber_name TEXT NOT NULL,
  meter_id TEXT NOT NULL,
  date DATE NOT NULL,
  prev_index NUMERIC NOT NULL,
  curr_index NUMERIC NOT NULL,
  consumption NUMERIC NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('Verified', 'Pending'))
);

-- 3. Invoices Table
CREATE TABLE IF NOT EXISTS invoices (
  id TEXT PRIMARY KEY,
  subscriber_id TEXT REFERENCES subscribers(id) ON DELETE CASCADE,
  subscriber_name TEXT NOT NULL,
  customer_address TEXT NOT NULL,
  customer_id TEXT NOT NULL,
  issue_date DATE NOT NULL,
  due_date DATE NOT NULL,
  prev_index NUMERIC NOT NULL,
  curr_index NUMERIC NOT NULL,
  consumption NUMERIC NOT NULL,
  subtotal NUMERIC NOT NULL,
  vat NUMERIC NOT NULL,
  total_amount NUMERIC NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('Paid', 'Pending', 'Overdue')),
  items JSONB NOT NULL DEFAULT '[]'
);

-- 4. Alerts Table
CREATE TABLE IF NOT EXISTS alerts (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  severity TEXT NOT NULL CHECK (severity IN ('critical', 'normal'))
);

-- ============================================================
-- Seed Initial Data
-- ============================================================

INSERT INTO subscribers (id, name, phone, address, registration_date, status, meter_id, tariff, prev_index)
VALUES
  ('AF-2024-001', 'Jonathan Doe',           '+1 (555) 012-3456', '124 Bluebell Way, Waterside Estates',             '2023-10-12', 'Active',   'M-10294',  'Standard',   1458.2),
  ('AF-2024-002', 'Sarah Miller',           '+1 (555) 098-7654', '45 Oak Ridge, Hillview',                          '2023-11-05', 'Inactive', 'M-22910',  'Standard',   892.4),
  ('AF-2024-003', 'Robert Kenedy',          '+1 (555) 234-5678', '888 Industrial Ave, Tech Park',                   '2024-01-14', 'Active',   'M-55122',  'Industrial', 4301.0),
  ('AF-2024-004', 'Emily Lawson',           '+1 (555) 876-5432', '12 Maple Court, Suburbia',                        '2024-02-22', 'Active',   'M-9001',   'Standard',   120.5),
  ('AF-9021-X',  'Jonathan H. Richards',   '+1 (555) 765-4321', '742 Evergreen Terrace, Springfield District',     '2023-05-18', 'Active',   'AQ-2023-M','Standard',   1452.3)
ON CONFLICT (id) DO NOTHING;

INSERT INTO readings (id, subscriber_id, subscriber_name, meter_id, date, prev_index, curr_index, consumption, status)
VALUES
  ('MR-2023-901', 'AF-2024-001', 'Jonathan Doe',  'M-10294',   '2023-08-14', 1420.5, 1458.2, 37.7, 'Verified'),
  ('MR-2023-902', 'AF-2024-002', 'Sarah Miller',  'M-22910',   '2023-07-12', 856.9,  892.4,  35.5, 'Verified'),
  ('MR-2023-903', 'AF-2024-003', 'Robert Kenedy', 'M-55122',   '2023-06-10', 4256.2, 4301.0, 44.8, 'Verified')
ON CONFLICT (id) DO NOTHING;

INSERT INTO invoices (id, subscriber_id, subscriber_name, customer_address, customer_id, issue_date, due_date, prev_index, curr_index, consumption, subtotal, vat, total_amount, status, items)
VALUES
  (
    'INV-2023-0842', 'AF-9021-X', 'Jonathan H. Richards',
    '742 Evergreen Terrace, Springfield District', 'AF-9021-X',
    '2023-10-12', '2023-10-26',
    1452.3, 1486.8, 34.5,
    98.46, 14.77, 113.23, 'Paid',
    '[
      {"description":"Water Usage Consumption","detail":"Standard Residential Tier (0-50m³)","unit":"34.5 m³","pricePerUnit":2.45,"total":84.53},
      {"description":"Monthly Fixed Service Charge","detail":"Maintenance and Infrastructure Levy","unit":"1 Unit","pricePerUnit":12.00,"total":12.00},
      {"description":"Environmental Tax","detail":"Water Source Conservation Fund (2%)","unit":"Flat","pricePerUnit":null,"total":1.93}
    ]'
  ),
  (
    'INV-2024-0001', 'AF-2024-003', 'Robert Kenedy',
    '888 Industrial Ave, Tech Park', 'AF-2024-003',
    '2024-01-20', '2024-02-03',
    4256.2, 4301.0, 44.8,
    268.44, 40.27, 308.71, 'Pending',
    '[
      {"description":"Water Usage Consumption","detail":"Industrial Bulk Tier (5.68/m³)","unit":"44.8 m³","pricePerUnit":5.68,"total":254.46},
      {"description":"Monthly Fixed Service Charge","detail":"Maintenance and Infrastructure Levy","unit":"1 Unit","pricePerUnit":12.00,"total":12.00},
      {"description":"Environmental Tax","detail":"Water Source Conservation Fund (2%)","unit":"Flat","pricePerUnit":null,"total":5.09}
    ]'
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO alerts (id, type, title, description, severity)
VALUES
  ('AL-001', 'leak',        'Potential Leak Detected', 'Zone 12, Node #4B. Unusually high nighttime consumption flow.', 'critical'),
  ('AL-002', 'maintenance', 'Meter Maintenance Due',   '24 meters in Sector B reach 5-year cycle next week.',          'normal')
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- Enable RLS (Row Level Security) — allow anon reads & writes
-- for development. Tighten these rules for production.
-- ============================================================

ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE readings    ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices    ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts      ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anon read" ON subscribers FOR SELECT USING (true);
CREATE POLICY "Allow anon insert" ON subscribers FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anon update" ON subscribers FOR UPDATE USING (true);

CREATE POLICY "Allow anon read" ON readings FOR SELECT USING (true);
CREATE POLICY "Allow anon insert" ON readings FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow anon read" ON invoices FOR SELECT USING (true);
CREATE POLICY "Allow anon insert" ON invoices FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anon update" ON invoices FOR UPDATE USING (true);

CREATE POLICY "Allow anon read" ON alerts FOR SELECT USING (true);
CREATE POLICY "Allow anon delete" ON alerts FOR DELETE USING (true);
