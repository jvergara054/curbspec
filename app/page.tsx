import { getCars } from '@/lib/db';
import { ListView } from '@/components/views/ListView';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const cars = await getCars();
  return <ListView cars={cars} />;
}
