import { NextResponse } from 'next/server';
import { getStore } from '@netlify/blobs';
import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'data', 'cars.json');
const isProduction = process.env.NETLIFY === 'true';

const getCars = async () => {
    try {
        // In production (Netlify), use Blobs
        if (isProduction) {
            const store = getStore('curbspec-data');
            const carsData = await store.get('cars', { type: 'json' });

            // If no data in blobs yet, initialize from file
            if (!carsData) {
                const fileContents = fs.readFileSync(dataPath, 'utf8');
                const initialCars = JSON.parse(fileContents);
                await store.setJSON('cars', initialCars);
                return initialCars;
            }

            return carsData;
        }

        // In development, use file system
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

export async function GET() {
    const cars = await getCars();
    return NextResponse.json(cars);
}

export async function POST(request: Request) {
    try {
        const cars = await getCars();
        const body = await request.json();

        const newId = Date.now();
        const newCar = { ...body, id: newId };

        cars.push(newCar);
        await saveCars(cars);

        return NextResponse.json(newCar);
    } catch (error) {
        console.error('Error in POST /api/cars:', error);
        return NextResponse.json(
            { error: 'Failed to save listing' },
            { status: 500 }
        );
    }
}
