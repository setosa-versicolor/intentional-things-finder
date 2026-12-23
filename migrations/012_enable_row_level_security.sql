-- Migration 012: Turn on row-level security
--
-- On Supabase, every table in the public schema is also served by Supabase's
-- web API, to anyone who has the project's address and its publishable key.
-- With row-level security (RLS) off, that means anyone can read, change or
-- delete these tables from a browser. Supabase's security check flags it as
-- "rls_disabled_in_public".
--
-- This app never uses that web API. The API routes, scrapers and scripts all
-- connect straight to Postgres (POSTGRES_URL / DATABASE_URL) as the owner of
-- these tables, and RLS doesn't apply to a table's owner. So RLS goes on with
-- no policies: the web API sees no rows and can change nothing, and the app
-- works exactly as before.
--
-- Safe on databases with no such web API too (Vercel/Neon, local, tests):
-- there it changes nothing anyone uses.

ALTER TABLE IF EXISTS cities             ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS places             ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS events             ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS recommendations    ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS scraped_events_raw ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS schema_migrations  ENABLE ROW LEVEL SECURITY;

-- The activities view reads places and events with its owner's rights, which
-- would let the web API read them through the view. Make it use the caller's
-- rights instead, so RLS above applies to it as well (Postgres 15+).
-- A later migration that drops and recreates this view must set this again.
ALTER VIEW IF EXISTS activities SET (security_invoker = true);
