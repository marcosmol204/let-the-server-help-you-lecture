export async function getCount() {
    const res = await fetch('/api/count');
    if (!res.ok) throw new Error('Failed to fetch count');
    return res.json();
}