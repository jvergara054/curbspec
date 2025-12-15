import { getProfile, getCars, getOrders } from '@/lib/db';
import { ProfileView } from '@/components/views/ProfileView';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
    const profile = await getProfile();
    const cars = await getCars();
    const orders = await getOrders();

    // Assuming all cars belong to the current user for this demo
    const activeListingsCount = cars.length;

    return (
        <ProfileView
            initialProfile={profile}
            orders={orders}
            activeListingsCount={activeListingsCount}
        />
    );
}
