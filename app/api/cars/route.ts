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

export async function GET() {
    const cars = getCars();
    return NextResponse.json(cars);
}

export async function POST(request: Request) {
    const cars = getCars();
    const body = await request.json();

    const newId = Date.now();
    const newCar = { ...body, id: newId };

    cars.push(newCar);
    fs.writeFileSync(dataPath, JSON.stringify(cars, null, 2));

    return NextResponse.json(newCar);
}
