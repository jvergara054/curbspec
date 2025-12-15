import { getCars } from '@/lib/db';
import { ListView } from '@/components/views/ListView';



export default async function Page() {
  const cars = await getCars();
  return <ListView cars={cars} />;
}
