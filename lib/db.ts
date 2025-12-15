import path from 'path';
import fs from 'fs/promises';

const dataFilePath = path.join(process.cwd(), 'data', 'cars.json');
const profileFilePath = path.join(process.cwd(), 'data', 'profile.json');
const ordersFilePath = path.join(process.cwd(), 'data', 'user_orders.json');

export async function getCars() {
    try {
        const data = await fs.readFile(dataFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

export async function getProfile() {
    try {
        const data = await fs.readFile(profileFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return { name: '', username: '', address: '' };
    }
}

export async function updateProfile(profileData: any) {
    await fs.writeFile(profileFilePath, JSON.stringify(profileData, null, 4));
    return profileData;
}

export async function getOrders() {
    try {
        const data = await fs.readFile(ordersFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}
