-- AnimeLive — Licensed Multi-Provider Streaming & Content Catalog Migration
-- Safe & idempotent: does not drop or overwrite any existing production tables.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. content_providers (public-safe provider metadata; private credentials
--    live strictly in server-side Cloudflare Worker secrets, never here)
CREATE TABLE IF NOT EXISTS public.content_providers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  authorization_status TEXT NOT NULL DEFAULT 'unconfigured'
    CHECK (authorization_status IN ('authorized', 'unconfigured', 'unsupported', 'unavailable', 'temporarily_failed')),
  supported_countries TEXT[] NOT NULL DEFAULT '{}',
  supported_formats TEXT[] NOT NULL DEFAULT ARRAY['hls'],
  priority INTEGER NOT NULL DEFAULT 10,
  enabled BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. licensed_titles
CREATE TABLE IF NOT EXISTS public.licensed_titles (
  anime_id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  rights_holder TEXT,
  enabled BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. episodes
CREATE TABLE IF NOT EXISTS public.episodes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  anime_id INTEGER NOT NULL REFERENCES public.licensed_titles(anime_id) ON DELETE CASCADE,
  episode_number INTEGER NOT NULL CHECK (episode_number > 0),
  title TEXT,
  duration_seconds INTEGER CHECK (duration_seconds IS NULL OR duration_seconds > 0),
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (anime_id, episode_number)
);

CREATE INDEX IF NOT EXISTS idx_episodes_anime_id
  ON public.episodes (anime_id, episode_number);

-- 4. episode_sources
CREATE TABLE IF NOT EXISTS public.episode_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  anime_id INTEGER NOT NULL,
  episode_number INTEGER NOT NULL CHECK (episode_number > 0),
  provider_id TEXT NOT NULL REFERENCES public.content_providers(id) ON DELETE RESTRICT,
  playback_type TEXT NOT NULL CHECK (playback_type IN ('hls', 'mp4', 'embed', 'dash')),
  playback_reference TEXT NOT NULL,
  territory_restrictions JSONB NOT NULL DEFAULT '{}'::jsonb,
  audio_language TEXT NOT NULL DEFAULT 'ja',
  subtitle_language TEXT DEFAULT 'en',
  rights_holder TEXT NOT NULL,
  license_start_date TIMESTAMPTZ,
  license_expiry_date TIMESTAMPTZ,
  enabled BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  FOREIGN KEY (anime_id, episode_number)
    REFERENCES public.episodes(anime_id, episode_number)
    ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_episode_sources_lookup
  ON public.episode_sources (anime_id, episode_number, enabled, provider_id);

CREATE INDEX IF NOT EXISTS idx_episode_sources_license_window
  ON public.episode_sources (license_start_date, license_expiry_date)
  WHERE enabled = TRUE;

-- 5. audio_tracks
CREATE TABLE IF NOT EXISTS public.audio_tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  episode_source_id UUID NOT NULL REFERENCES public.episode_sources(id) ON DELETE CASCADE,
  language_code TEXT NOT NULL,
  label TEXT NOT NULL,
  track_reference TEXT,
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audio_tracks_source
  ON public.audio_tracks (episode_source_id, language_code);

-- 6. subtitle_tracks
CREATE TABLE IF NOT EXISTS public.subtitle_tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  episode_source_id UUID NOT NULL REFERENCES public.episode_sources(id) ON DELETE CASCADE,
  language_code TEXT NOT NULL,
  label TEXT NOT NULL,
  subtitle_url TEXT NOT NULL,
  format TEXT NOT NULL DEFAULT 'vtt' CHECK (format IN ('vtt', 'ass', 'srt')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_subtitle_tracks_source
  ON public.subtitle_tracks (episode_source_id, language_code);

-- 7. provider_health
CREATE TABLE IF NOT EXISTS public.provider_health (
  provider_id TEXT PRIMARY KEY REFERENCES public.content_providers(id) ON DELETE CASCADE,
  state TEXT NOT NULL DEFAULT 'available' CHECK (state IN ('available', 'cooldown', 'disabled')),
  failure_count INTEGER NOT NULL DEFAULT 0,
  last_failure_reason TEXT,
  last_failed_at TIMESTAMPTZ,
  cooldown_until TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security on all tables
ALTER TABLE public.content_providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.licensed_titles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.episodes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.episode_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audio_tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subtitle_tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.provider_health ENABLE ROW LEVEL SECURITY;

-- Public read policies: only enabled, authorized, currently-licensed rows
DROP POLICY IF EXISTS "Public read authorized providers" ON public.content_providers;
CREATE POLICY "Public read authorized providers"
  ON public.content_providers FOR SELECT
  USING (enabled = TRUE AND authorization_status = 'authorized');

DROP POLICY IF EXISTS "Public read enabled licensed titles" ON public.licensed_titles;
CREATE POLICY "Public read enabled licensed titles"
  ON public.licensed_titles FOR SELECT
  USING (enabled = TRUE);

DROP POLICY IF EXISTS "Public read enabled episodes" ON public.episodes;
CREATE POLICY "Public read enabled episodes"
  ON public.episodes FOR SELECT
  USING (
    enabled = TRUE
    AND EXISTS (
      SELECT 1 FROM public.licensed_titles lt
      WHERE lt.anime_id = episodes.anime_id AND lt.enabled = TRUE
    )
  );

DROP POLICY IF EXISTS "Public read active licensed episode sources" ON public.episode_sources;
CREATE POLICY "Public read active licensed episode sources"
  ON public.episode_sources FOR SELECT
  USING (
    enabled = TRUE
    AND (license_start_date IS NULL OR license_start_date <= NOW())
    AND (license_expiry_date IS NULL OR license_expiry_date >= NOW())
    AND EXISTS (
      SELECT 1 FROM public.content_providers cp
      WHERE cp.id = episode_sources.provider_id
        AND cp.enabled = TRUE
        AND cp.authorization_status = 'authorized'
    )
  );

DROP POLICY IF EXISTS "Public read audio tracks for active sources" ON public.audio_tracks;
CREATE POLICY "Public read audio tracks for active sources"
  ON public.audio_tracks FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.episode_sources es
      WHERE es.id = audio_tracks.episode_source_id
        AND es.enabled = TRUE
        AND (es.license_start_date IS NULL OR es.license_start_date <= NOW())
        AND (es.license_expiry_date IS NULL OR es.license_expiry_date >= NOW())
    )
  );

DROP POLICY IF EXISTS "Public read subtitle tracks for active sources" ON public.subtitle_tracks;
CREATE POLICY "Public read subtitle tracks for active sources"
  ON public.subtitle_tracks FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.episode_sources es
      WHERE es.id = subtitle_tracks.episode_source_id
        AND es.enabled = TRUE
        AND (es.license_start_date IS NULL OR es.license_start_date <= NOW())
        AND (es.license_expiry_date IS NULL OR es.license_expiry_date >= NOW())
    )
  );

DROP POLICY IF EXISTS "Public read provider health" ON public.provider_health;
CREATE POLICY "Public read provider health"
  ON public.provider_health FOR SELECT
  USING (TRUE);

-- Admin-only write policies (service_role or JWT app_metadata.role = 'admin')
DROP POLICY IF EXISTS "Admin manage content_providers" ON public.content_providers;
CREATE POLICY "Admin manage content_providers"
  ON public.content_providers FOR ALL
  USING (auth.role() = 'service_role' OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (auth.role() = 'service_role' OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "Admin manage licensed_titles" ON public.licensed_titles;
CREATE POLICY "Admin manage licensed_titles"
  ON public.licensed_titles FOR ALL
  USING (auth.role() = 'service_role' OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (auth.role() = 'service_role' OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "Admin manage episodes" ON public.episodes;
CREATE POLICY "Admin manage episodes"
  ON public.episodes FOR ALL
  USING (auth.role() = 'service_role' OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (auth.role() = 'service_role' OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "Admin manage episode_sources" ON public.episode_sources;
CREATE POLICY "Admin manage episode_sources"
  ON public.episode_sources FOR ALL
  USING (auth.role() = 'service_role' OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (auth.role() = 'service_role' OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "Admin manage audio_tracks" ON public.audio_tracks;
CREATE POLICY "Admin manage audio_tracks"
  ON public.audio_tracks FOR ALL
  USING (auth.role() = 'service_role' OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (auth.role() = 'service_role' OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "Admin manage subtitle_tracks" ON public.subtitle_tracks;
CREATE POLICY "Admin manage subtitle_tracks"
  ON public.subtitle_tracks FOR ALL
  USING (auth.role() = 'service_role' OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (auth.role() = 'service_role' OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "Admin manage provider_health" ON public.provider_health;
CREATE POLICY "Admin manage provider_health"
  ON public.provider_health FOR ALL
  USING (auth.role() = 'service_role' OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (auth.role() = 'service_role' OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
