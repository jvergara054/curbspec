import { NextResponse } from 'next/server';
import { getStore } from '@netlify/blobs';
import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'data', 'cars.json');
const isProduction = process.env.NETLIFY === 'true';

const getCars = async () => {
    try {
        if (isProduction) {
            const store = getStore('curbspec-data');
            const carsData = await store.get('cars', { type: 'json' });

            if (!carsData) {
                const fileContents = fs.readFileSync(dataPath, 'utf8');
                const initialCars = JSON.parse(fileContents);
                await store.setJSON('cars', initialCars);
                return initialCars;
            }

            return carsData;
        }

        if (!fs.existsSync(dataPath)) return [];
        const fileContents = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(fileContents);
    } catch (e) {
        console.error('Error getting cars:', e);
        return [];
    }
};

const saveCars = async (cars: any[]) => {
    try {
        if (isProduction) {
            const store = getStore('curbspec-data');
            await store.setJSON('cars', cars);
        } else {
            fs.writeFileSync(dataPath, JSON.stringify(cars, null, 2));
        }
    } catch (e) {
        console.error('Error saving cars:', e);
        throw e;
    }
};

export async function PUT(request: Request, props: { params: Promise<{ id: string }> }) {
    try {
        const params = await props.params;
        const cars = await getCars();
        const body = await request.json();
        const carId = parseInt(params.id);

        const index = cars.findIndex((c: any) => c.id === carId);
        if (index === -1) return NextResponse.json({ error: 'Car not found' }, { status: 404 });

        const updatedCar = { ...cars[index], ...body, id: carId };
        cars[index] = updatedCar;

        await saveCars(cars);
        return NextResponse.json(updatedCar);
    } catch (error) {
        console.error('Error in PUT /api/cars/[id]:', error);
        return NextResponse.json(
            { error: 'Failed to update listing' },
            { status: 500 }
        );
    }
}

export async function DELETE(request: Request, props: { params: Promise<{ id: string }> }) {
    try {
        const params = await props.params;
        let cars = await getCars();
        const carId = parseInt(params.id);

        cars = cars.filter((c: any) => c.id !== carId);

        await saveCars(cars);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error in DELETE /api/cars/[id]:', error);
        return NextResponse.json(
            { error: 'Failed to delete listing' },
            { status: 500 }
        );
    }
}

