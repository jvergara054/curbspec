import { GarageView } from '@/components/views/GarageView';
import fs from 'fs';
import path from 'path';

async function getCars() {
    const filePath = path.join(process.cwd(), 'data', 'cars.json');
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(fileContents);
    return data;
}

export default async function GaragePage() {
    const cars = await getCars();
    return <GarageView cars={cars} />;
}
