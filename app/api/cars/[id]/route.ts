import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'data', 'cars.json');

const getCars = () => {
    try {
        if (!fs.existsSync(dataPath)) return [];
        const fileContents = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(fileContents);
    } catch (e) {
        return [];
    }
};

export async function PUT(request: Request, props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const cars = getCars();
    const body = await request.json();
    const carId = parseInt(params.id);

    const index = cars.findIndex((c: any) => c.id === carId);
    if (index === -1) return NextResponse.json({ error: 'Car not found' }, { status: 404 });

    const updatedCar = { ...cars[index], ...body, id: carId };
    cars[index] = updatedCar;

    fs.writeFileSync(dataPath, JSON.stringify(cars, null, 2));
    return NextResponse.json(updatedCar);
}

export async function DELETE(request: Request, props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    let cars = getCars();
    const carId = parseInt(params.id);

    cars = cars.filter((c: any) => c.id !== carId);

    fs.writeFileSync(dataPath, JSON.stringify(cars, null, 2));
    return NextResponse.json({ success: true });
}
