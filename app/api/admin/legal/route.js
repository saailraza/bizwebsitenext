import { guarded, json, readBody, ApiError } from '@/lib/adminApi';
import { readFile, writeFile } from '@/lib/store';
import { validateLegal } from '@/lib/validateSite';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const FILE = 'content/legal.json';

export const GET = guarded(async () => {
  const f = await readFile(FILE);
  if (!f) throw new ApiError('legal.json was not found in the repository.', 404);
  return json(JSON.parse(f.text));
});

export const PUT = guarded(
  async (req) => {
    const value = validateLegal(await readBody(req, 600000));
    await writeFile(FILE, JSON.stringify(value, null, 1) + '\n', 'Admin: update privacy policy and terms');
    return json({ ok: true });
  },
  { write: true }
);
