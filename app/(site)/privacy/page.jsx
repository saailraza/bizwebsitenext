import LegalPage from '@/components/LegalPage';
import { buildMeta } from '@/lib/seo';
import { PRIVACY } from '@/lib/legal';

export function generateMetadata() {
  return buildMeta({ path: PRIVACY.path, title: PRIVACY.title, description: PRIVACY.description });
}

export default function Page() {
  return <LegalPage doc={PRIVACY} />;
}
