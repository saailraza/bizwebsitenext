import { guarded, json, readBody, ApiError } from '@/lib/adminApi';
import { readFile, writeFile } from '@/lib/store';
import { validateResources } from '@/lib/validateSite';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const FILE = 'public/legacy/resources.json';

const load = async () => {
  const f = await readFile(FILE);
  if (!f) throw new ApiError('resources.json was not found in the repository.', 404);
  return JSON.parse(f.text);
};

export const GET = guarded(async () => {
  const d = await load();
  return json({ ctries: d.ctries, cats: d.cats, checks: d.checks, faq: d.faq });
});

export const PUT = guarded(
  async (req) => {
    const value = validateResources(await readBody(req, 900000), await load());
    await writeFile(FILE, JSON.stringify(value), 'Admin: update resources checklists and FAQ');
    return json({ ok: true });
  },
  { write: true }
);
