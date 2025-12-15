import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs/promises';

const dataFilePath = path.join(process.cwd(), 'data', 'cars.json');

async function getCars() {
    const data = await fs.readFile(dataFilePath, 'utf8');
    return JSON.parse(data);
}

async function saveCars(cars: any[]) {
    await fs.writeFile(dataFilePath, JSON.stringify(cars, null, 2));
}

export async function PUT(request: Request, props: { params: Promise<{ id: string }> }) {
    try {
        const params = await props.params;
        const id = parseInt(params.id);
        const updates = await request.json();
        const cars = await getCars();
        const index = cars.findIndex((c: any) => c.id === id);

        if (index === -1) {
            return NextResponse.json({ error: 'Car not found' }, { status: 404 });
        }

        cars[index] = { ...cars[index], ...updates };
        await saveCars(cars);
        return NextResponse.json(cars[index]);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
    }
}

export async function DELETE(request: Request, props: { params: Promise<{ id: string }> }) {
    try {
        const params = await props.params;
        const id = parseInt(params.id);
        let cars = await getCars();
        cars = cars.filter((c: any) => c.id !== id);
        await saveCars(cars);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
    }
}
