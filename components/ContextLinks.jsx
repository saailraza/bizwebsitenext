import Link from 'next/link';
import { pickLinks } from '@/lib/seo-anchor-map';

// "Related services and free tools": 3-4 visible links chosen from the post's topic.
export default function ContextLinks({ post }) {
  const used = [...String(post.body || '').matchAll(/href="([^"#?]+)"/g)].map((m) => m[1]);
  const related = (post.related || []).map((r) => r.href);
  const links = pickLinks(post, [...used, ...related, `/blog/${post.slug}/`], 4);
  if (!links.length) return null;
  return (
    <div className="rel">
      <h3>Related services and free tools</h3>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.text}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
