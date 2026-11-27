import { legacyRoute, legacyMeta } from '@/lib/legacy';
import ClientsSection from '@/components/ClientsSection';

export function generateMetadata() {
  return legacyMeta('/');
}

export default function Page() {
  return (
    <>
      {legacyRoute('home', '/')}
      <ClientsSection />
    </>
  );
}
