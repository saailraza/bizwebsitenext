import { guarded, json } from '@/lib/adminApi';
import { readFile, listDir, mode } from '@/lib/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const safe = async (fn, d) => {
  try {
    return await fn();
  } catch (e) {
    return d;
  }
};
const parse = (f, d) => {
  try {
    return f ? JSON.parse(f.text) : d;
  } catch (e) {
    return d;
  }
};

export const GET = guarded(async () => {
  const storage = mode();
  const env = {
    password: !!process.env.ADMIN_PASSWORD,
    secret: !!process.env.ADMIN_SECRET,
    token: !!process.env.GITHUB_TOKEN,
    repo: !!process.env.GITHUB_REPO,
  };
  if (storage === 'none') return json({ storage, env });
  const [posts, jobs, apps, bot, rates, legal, res] = await Promise.all([
    safe(() => listDir('content/blog'), []),
    safe(async () => parse(await readFile('content/jobs.json'), { items: [] }), { items: [] }),
    safe(async () => parse(await readFile('content/apps.json'), {}), {}),
    safe(async () => parse(await readFile('public/bizbot-config.json'), {}), {}),
    safe(async () => parse(await readFile('content/rates.json'), {}), {}),
    safe(async () => parse(await readFile('content/legal.json'), {}), {}),
    safe(async () => parse(await readFile('public/legacy/resources.json'), {}), {}),
  ]);
  const items = jobs.items || [];
  const c = (rates.calendar || {});
  return json({
    storage,
    env,
    posts: posts.length,
    jobs: { total: items.length, open: items.filter((j) => j.active !== false).length },
    apps: { set: ['bizloan', 'bizbook', 'bizkhata'].filter((k) => apps[k]).length, total: 3 },
    bot: { enabled: !!bot.enabled },
    rates: { updated: rates.updated || '', checked: c.checked || '' },
    legal: { updated: legal.updated || '' },
    resources: { checklists: (res.checks || []).length, faq: (res.faq || []).length, countries: (res.ctries || []).length },
  });
});
