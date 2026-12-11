import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const migration = readFileSync('drizzle/migrations/0001_restrict_public_site_settings.sql', 'utf8');

describe('Site settings access boundaries', () => {
  it('restricts anonymous reads to the public website record', () => {
    expect(migration).toMatch(/ALTER POLICY public_settings ON public\.site_settings TO anon USING \(id = 'main'\)/);
    expect(migration).not.toMatch(/USING\s*\(true\)/i);
  });

  it('allows customers to read only main settings unless they are administrators', () => {
    expect(migration).toMatch(/FOR SELECT TO authenticated USING \(id = 'main' OR \(select public\.has_role\(\(select auth\.uid\(\)\), 'admin'::public\.app_role\)\)\)/);
  });

  it('retains administrator checks for every write operation', () => {
    const adminCheck = "(select public.has_role((select auth.uid()), 'admin'::public.app_role))";
    expect(migration).toContain(`FOR INSERT TO authenticated WITH CHECK (${adminCheck})`);
    expect(migration).toContain(`FOR UPDATE TO authenticated USING (${adminCheck}) WITH CHECK (${adminCheck})`);
    expect(migration).toContain(`FOR DELETE TO authenticated USING (${adminCheck})`);
  });
});