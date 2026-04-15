-- Supabase Database Schema for Case dei Nobili
-- Run this in the Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: estates
CREATE TABLE IF NOT EXISTS estates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title JSONB NOT NULL DEFAULT '{}',
  description JSONB NOT NULL DEFAULT '{}',
  location TEXT NOT NULL,
  price_per_night INTEGER DEFAULT 0,
  images TEXT[] DEFAULT '{}',
  features JSONB DEFAULT '{}',
  airbnb_url TEXT,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: content_pages (for lightweight CMS)
CREATE TABLE IF NOT EXISTS content_pages (
  slug TEXT PRIMARY KEY,
  title JSONB NOT NULL DEFAULT '{}',
  content JSONB NOT NULL DEFAULT '{}',
  meta_description JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE estates ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_pages ENABLE ROW LEVEL SECURITY;

-- Policies: SELECT public, INSERT/UPDATE only service role
CREATE POLICY "Allow public SELECT on estates"
  ON estates FOR SELECT
  USING (true);

CREATE POLICY "Allow public SELECT on content_pages"
  ON content_pages FOR SELECT
  USING (true);

-- Storage bucket: estate-images
-- Create this via Supabase Dashboard or API:
-- Bucket name: estate-images
-- Public: true
-- File size limit: 10MB
-- Allowed MIME types: image/jpeg, image/png, image/webp, image/avif

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_estates_slug ON estates(slug);
CREATE INDEX IF NOT EXISTS idx_estates_is_featured ON estates(is_featured);
CREATE INDEX IF NOT EXISTS idx_content_pages_slug ON content_pages(slug);
