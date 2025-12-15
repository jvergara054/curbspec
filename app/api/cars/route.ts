import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs/promises';

const dataFilePath = path.join(process.cwd(), 'data', 'cars.json');

async function getCars() {
    try {
        const data = await fs.readFile(dataFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

async function saveCars(cars: any[]) {
    await fs.writeFile(dataFilePath, JSON.stringify(cars, null, 2));
}

export async function GET() {
    try {
        const cars = await getCars();
        return NextResponse.json(cars);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to load cars' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const newCar = await request.json();
        const cars = await getCars();
        const carWithId = { ...newCar, id: Date.now() };
        cars.unshift(carWithId);
        await saveCars(cars);
        return NextResponse.json(carWithId);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to save car' }, { status: 500 });
    }
}
