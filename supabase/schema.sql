-- DigitalGold Institute — Supabase Schema
-- Run this in the Supabase SQL Editor

-- Authors table
CREATE TABLE authors (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  bio TEXT,
  short_bio TEXT,
  photo TEXT,
  role TEXT NOT NULL,
  research_areas TEXT[],
  article_count INTEGER DEFAULT 0,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Categories table
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Articles table
CREATE TABLE articles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  subtitle TEXT,
  excerpt TEXT,
  content TEXT,
  cover_image TEXT,
  author_id UUID REFERENCES authors(id),
  category_id UUID REFERENCES categories(id),
  published_at TIMESTAMPTZ,
  reading_time INTEGER,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  featured BOOLEAN DEFAULT false,
  reference_id TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Research table
CREATE TABLE research (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  abstract TEXT,
  content TEXT,
  category_id UUID REFERENCES categories(id),
  published_at TIMESTAMPTZ,
  status TEXT DEFAULT 'working-paper' CHECK (status IN ('working-paper', 'published')),
  pages INTEGER,
  document_url TEXT,
  reference_id TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Research authors (many-to-many)
CREATE TABLE research_authors (
  research_id UUID REFERENCES research(id) ON DELETE CASCADE,
  author_id UUID REFERENCES authors(id) ON DELETE CASCADE,
  PRIMARY KEY (research_id, author_id)
);

-- Reports table
CREATE TABLE reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  cover_image TEXT,
  published_at TIMESTAMPTZ,
  pages INTEGER,
  document_url TEXT,
  type TEXT CHECK (type IN ('annual', 'special', 'research')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Report authors (many-to-many)
CREATE TABLE report_authors (
  report_id UUID REFERENCES reports(id) ON DELETE CASCADE,
  author_id UUID REFERENCES authors(id) ON DELETE CASCADE,
  PRIMARY KEY (report_id, author_id)
);

-- Events table
CREATE TABLE events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  location TEXT,
  image TEXT,
  registration_url TEXT,
  status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'past', 'ongoing')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Event speakers
CREATE TABLE event_speakers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  title TEXT,
  sort_order INTEGER DEFAULT 0
);

-- Newsletter subscribers
CREATE TABLE newsletter_subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  subscribed_at TIMESTAMPTZ DEFAULT NOW(),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed'))
);

-- Enable RLS
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE research ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE authors ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Public read policies for published content
CREATE POLICY "Public articles are viewable by everyone" ON articles
  FOR SELECT USING (status = 'published');

CREATE POLICY "Research is viewable by everyone" ON research
  FOR SELECT USING (true);

CREATE POLICY "Reports are viewable by everyone" ON reports
  FOR SELECT USING (true);

CREATE POLICY "Authors are viewable by everyone" ON authors
  FOR SELECT USING (true);

CREATE POLICY "Categories are viewable by everyone" ON categories
  FOR SELECT USING (true);

CREATE POLICY "Events are viewable by everyone" ON events
  FOR SELECT USING (true);

-- Newsletter insert policy (public can subscribe)
CREATE POLICY "Anyone can subscribe to newsletter" ON newsletter_subscribers
  FOR INSERT WITH CHECK (true);
