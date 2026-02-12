-- Add cost column to events table
ALTER TABLE events ADD COLUMN cost NUMERIC(10, 2) DEFAULT 20.00;

-- Set all existing events to £20
UPDATE events SET cost = 20.00 WHERE cost IS NULL;
