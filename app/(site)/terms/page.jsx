import LegalPage from '@/components/LegalPage';
import { buildMeta } from '@/lib/seo';
import { TERMS } from '@/lib/legal';

export function generateMetadata() {
  return buildMeta({ path: TERMS.path, title: TERMS.title, description: TERMS.description });
}

export default function Page() {
  return <LegalPage doc={TERMS} />;
}
