
import { Suspense } from 'react';
import { CheckoutView } from '@/components/views/CheckoutView';
import { getCars } from '@/lib/db';

export async function generateStaticParams() {
    const cars = await getCars();
    return cars.map((car: any) => ({
        id: car.id.toString(),
    }));
}

export default async function CheckoutPage(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const cars = await getCars();
    const car = cars.find((c: any) => c.id.toString() === params.id);

    if (!car) {
        return <div>Car not found</div>;
    }

    return (
        <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Loading Checkout...</div>}>
            <CheckoutView car={car} />
        </Suspense>
    );
}
