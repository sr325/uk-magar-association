-- Add category and year columns to committee_members and executive_members

ALTER TABLE committee_members ADD COLUMN IF NOT EXISTS category TEXT DEFAULT 'executive';
ALTER TABLE committee_members ADD COLUMN IF NOT EXISTS year INTEGER;

ALTER TABLE executive_members ADD COLUMN IF NOT EXISTS category TEXT DEFAULT 'executive';
ALTER TABLE executive_members ADD COLUMN IF NOT EXISTS year INTEGER;

-- Create indexes for filtering
CREATE INDEX IF NOT EXISTS idx_committee_category ON committee_members(category);
CREATE INDEX IF NOT EXISTS idx_committee_year ON committee_members(year);
CREATE INDEX IF NOT EXISTS idx_executive_category ON executive_members(category);
CREATE INDEX IF NOT EXISTS idx_executive_year ON executive_members(year);
