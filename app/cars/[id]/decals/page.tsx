import { getCars } from '@/lib/db';
import { ManageDecalsView } from '@/components/views/ManageDecalsView';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
    const cars = await getCars();
    return cars.map((car: any) => ({
        id: car.id.toString(),
    }));
}

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const cars = await getCars();
    const id = parseInt(params.id);
    const car = cars.find((c: any) => c.id === id);

    if (!car) notFound();

    return <ManageDecalsView car={car} />;
}
