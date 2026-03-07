import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
    try {
        const { id } = await params;

        const res = await fetch(`https://fakestoreapi.com/products/${id}`, { next: { revalidate: 3600 } });

        if (!res.ok) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        const product = await res.json();
        return NextResponse.json(product);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
    }
}
