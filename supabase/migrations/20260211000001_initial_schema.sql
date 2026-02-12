-- UK Magar Association - Initial Schema
-- Run this in your Supabase SQL editor

-- Enable pgcrypto for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================
-- ENUMS
-- ============================================
CREATE TYPE clothing_gender AS ENUM ('men', 'women');

-- ============================================
-- TABLES
-- ============================================

-- 1. Slideshow Images (homepage carousel)
CREATE TABLE slideshow_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  image_url TEXT NOT NULL,
  description TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Events
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ,
  location TEXT NOT NULL,
  image_url TEXT,
  gallery_urls TEXT[] DEFAULT '{}',
  is_featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. News
CREATE TABLE news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  image_url TEXT,
  author TEXT,
  is_published BOOLEAN NOT NULL DEFAULT true,
  published_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Notifications
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'info',
  is_active BOOLEAN NOT NULL DEFAULT true,
  starts_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Committee Members
CREATE TABLE committee_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  position TEXT,
  image_url TEXT,
  bio TEXT,
  email TEXT,
  phone TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. Executive Members
CREATE TABLE executive_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  position TEXT,
  image_url TEXT,
  bio TEXT,
  email TEXT,
  phone TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. History Sections
CREATE TABLE history_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 8. Membership Info
CREATE TABLE membership_info (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  benefits TEXT[],
  fee_details TEXT,
  contact_email TEXT,
  contact_phone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. Contact Info
CREATE TABLE contact_info (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  address TEXT,
  email TEXT,
  phone TEXT,
  facebook_url TEXT,
  twitter_url TEXT,
  youtube_url TEXT,
  instagram_url TEXT,
  map_embed_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 10. Language Resources
CREATE TABLE language_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  english_word TEXT NOT NULL,
  magar_word TEXT NOT NULL,
  pronunciation TEXT,
  audio_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 11. Clothing Guides
CREATE TABLE clothing_guides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  gender clothing_gender NOT NULL,
  description TEXT,
  image_url TEXT,
  steps JSONB NOT NULL DEFAULT '[]',
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 12. Translations
CREATE TABLE translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT NOT NULL UNIQUE,
  en TEXT NOT NULL,
  np TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 13. Site Settings (general key-value config)
CREATE TABLE site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT NOT NULL UNIQUE,
  value TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX idx_events_date ON events(date DESC);
CREATE INDEX idx_events_featured ON events(is_featured) WHERE is_featured = true;
CREATE INDEX idx_news_published ON news(published_at DESC) WHERE is_published = true;
CREATE INDEX idx_notifications_active ON notifications(is_active) WHERE is_active = true;
CREATE INDEX idx_committee_order ON committee_members(display_order);
CREATE INDEX idx_executive_order ON executive_members(display_order);
CREATE INDEX idx_history_order ON history_sections(display_order);
CREATE INDEX idx_slideshow_order ON slideshow_images(display_order);
CREATE INDEX idx_language_category ON language_resources(category);
CREATE INDEX idx_clothing_gender ON clothing_guides(gender);
CREATE INDEX idx_translations_key ON translations(key);

-- ============================================
-- UPDATED_AT TRIGGER FUNCTION
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to all tables
CREATE TRIGGER update_slideshow_images_updated_at BEFORE UPDATE ON slideshow_images FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_news_updated_at BEFORE UPDATE ON news FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_notifications_updated_at BEFORE UPDATE ON notifications FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_committee_members_updated_at BEFORE UPDATE ON committee_members FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_executive_members_updated_at BEFORE UPDATE ON executive_members FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_history_sections_updated_at BEFORE UPDATE ON history_sections FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_membership_info_updated_at BEFORE UPDATE ON membership_info FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_contact_info_updated_at BEFORE UPDATE ON contact_info FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_language_resources_updated_at BEFORE UPDATE ON language_resources FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_clothing_guides_updated_at BEFORE UPDATE ON clothing_guides FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_translations_updated_at BEFORE UPDATE ON translations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_site_settings_updated_at BEFORE UPDATE ON site_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Enable RLS on all tables
ALTER TABLE slideshow_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE committee_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE executive_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE history_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE language_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE clothing_guides ENABLE ROW LEVEL SECURITY;
ALTER TABLE translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Public SELECT policies (anyone can read)
CREATE POLICY "Public read access" ON slideshow_images FOR SELECT USING (true);
CREATE POLICY "Public read access" ON events FOR SELECT USING (true);
CREATE POLICY "Public read access" ON news FOR SELECT USING (true);
CREATE POLICY "Public read access" ON notifications FOR SELECT USING (true);
CREATE POLICY "Public read access" ON committee_members FOR SELECT USING (true);
CREATE POLICY "Public read access" ON executive_members FOR SELECT USING (true);
CREATE POLICY "Public read access" ON history_sections FOR SELECT USING (true);
CREATE POLICY "Public read access" ON membership_info FOR SELECT USING (true);
CREATE POLICY "Public read access" ON contact_info FOR SELECT USING (true);
CREATE POLICY "Public read access" ON language_resources FOR SELECT USING (true);
CREATE POLICY "Public read access" ON clothing_guides FOR SELECT USING (true);
CREATE POLICY "Public read access" ON translations FOR SELECT USING (true);
CREATE POLICY "Public read access" ON site_settings FOR SELECT USING (true);

-- Authenticated INSERT/UPDATE/DELETE policies (admins only)
CREATE POLICY "Admin insert" ON slideshow_images FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admin update" ON slideshow_images FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete" ON slideshow_images FOR DELETE TO authenticated USING (true);

CREATE POLICY "Admin insert" ON events FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admin update" ON events FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete" ON events FOR DELETE TO authenticated USING (true);

CREATE POLICY "Admin insert" ON news FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admin update" ON news FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete" ON news FOR DELETE TO authenticated USING (true);

CREATE POLICY "Admin insert" ON notifications FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admin update" ON notifications FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete" ON notifications FOR DELETE TO authenticated USING (true);

CREATE POLICY "Admin insert" ON committee_members FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admin update" ON committee_members FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete" ON committee_members FOR DELETE TO authenticated USING (true);

CREATE POLICY "Admin insert" ON executive_members FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admin update" ON executive_members FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete" ON executive_members FOR DELETE TO authenticated USING (true);

CREATE POLICY "Admin insert" ON history_sections FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admin update" ON history_sections FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete" ON history_sections FOR DELETE TO authenticated USING (true);

CREATE POLICY "Admin insert" ON membership_info FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admin update" ON membership_info FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete" ON membership_info FOR DELETE TO authenticated USING (true);

CREATE POLICY "Admin insert" ON contact_info FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admin update" ON contact_info FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete" ON contact_info FOR DELETE TO authenticated USING (true);

CREATE POLICY "Admin insert" ON language_resources FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admin update" ON language_resources FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete" ON language_resources FOR DELETE TO authenticated USING (true);

CREATE POLICY "Admin insert" ON clothing_guides FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admin update" ON clothing_guides FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete" ON clothing_guides FOR DELETE TO authenticated USING (true);

CREATE POLICY "Admin insert" ON translations FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admin update" ON translations FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete" ON translations FOR DELETE TO authenticated USING (true);

CREATE POLICY "Admin insert" ON site_settings FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admin update" ON site_settings FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete" ON site_settings FOR DELETE TO authenticated USING (true);

-- ============================================
-- STORAGE BUCKET
-- ============================================
-- Run this in the Supabase dashboard or via the storage API:
-- 1. Create a bucket called "images" with public access
-- 2. Add policy: Public can read all files
-- 3. Add policy: Authenticated users can upload/update/delete files

INSERT INTO storage.buckets (id, name, public) VALUES ('images', 'images', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read images" ON storage.objects FOR SELECT USING (bucket_id = 'images');
CREATE POLICY "Admin upload images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'images');
CREATE POLICY "Admin update images" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'images') WITH CHECK (bucket_id = 'images');
CREATE POLICY "Admin delete images" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'images');
