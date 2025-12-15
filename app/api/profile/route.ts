import { NextResponse } from 'next/server';
import { updateProfile } from '@/lib/db';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const updatedProfile = await updateProfile(body);
        return NextResponse.json(updatedProfile);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
    }
}
