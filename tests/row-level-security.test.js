import { describe, it, expect, beforeAll } from 'vitest';
import { createTestDatabase } from './helpers/pglite.js';

// Supabase's web API runs queries as the "anon" role, which Supabase grants
// full table access by default. This app connects as the tables' owner. After 012, anon must see nothing and the owner everything.
describe('row-level security (012)', () => {
  let pool;

  beforeAll(async () => {
    ({ pool } = await createTestDatabase());
    await pool.query(`
      CREATE ROLE anon NOLOGIN;
      GRANT USAGE ON SCHEMA public TO anon;
      GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO anon;
      GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO anon;
    `);
  }, 60000);

  const asAnon = async (sql) => {
    await pool.query('SET ROLE anon');
    try {
      return await pool.query(sql);
    } finally {
      await pool.query('RESET ROLE');
    }
  };

  it('is on for every app table', async () => {
    const { rows } = await pool.query(`
      SELECT relname FROM pg_class
      WHERE relnamespace = 'public'::regnamespace AND relkind = 'r' AND NOT relrowsecurity
    `);
    expect(rows).toEqual([]);
  });

  it('hides every row from the web API role, through the view too', async () => {
    for (const table of ['cities', 'places', 'events', 'recommendations', 'scraped_events_raw', 'activities']) {
      const { rows } = await asAnon(`SELECT COUNT(*)::int AS n FROM ${table}`);
      expect(rows[0].n, table).toBe(0);
    }
  });

  it('stops the web API role from changing data', async () => {
    await asAnon("UPDATE places SET name = 'changed'");
    await expect(asAnon("INSERT INTO cities (name, slug, state, timezone, center_lat, center_lng) VALUES ('X', 'x', 'WI', 'America/Chicago', 0, 0)")).rejects.toThrow(/row-level security/);
    const { rows } = await pool.query("SELECT COUNT(*)::int AS n FROM places WHERE name = 'changed'");
    expect(rows[0].n).toBe(0);
  });

  it('leaves the app (the owner) reading and writing as before', async () => {
    const { rows } = await pool.query('SELECT COUNT(*)::int AS n FROM activities');
    expect(rows[0].n).toBeGreaterThan(0);
    await pool.query("INSERT INTO recommendations (requested_at) VALUES (NOW())");
  });
});
