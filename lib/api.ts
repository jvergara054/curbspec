export async function fetchCars() {
    const res = await fetch('/api/cars');
    if (!res.ok) throw new Error('Failed to fetch cars');
    return res.json();
}

export async function createCar(data: any) {
    const res = await fetch('/api/cars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create car');
    return res.json();
}

export async function updateCar(id: number, data: any) {
    const res = await fetch(`/api/cars/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update car');
    return res.json();
}

export async function deleteCar(id: number) {
    const res = await fetch(`/api/cars/${id}`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete car');
    return res.json();
}
