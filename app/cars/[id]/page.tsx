import { getCars } from '@/lib/db';
import { DetailView } from '@/components/views/DetailView';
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

    const otherCars = cars.filter((c: any) => c.id !== id);

    return <DetailView car={car} moreCars={otherCars} />;
}
