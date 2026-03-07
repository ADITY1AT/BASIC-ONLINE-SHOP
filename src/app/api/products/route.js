import { NextResponse } from 'next/server';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const limit = searchParams.get('limit');
        const category = searchParams.get('category');

        let url = 'https://fakestoreapi.com/products';
        if (category) {
            url = `https://fakestoreapi.com/products/category/${category}`;
        }
        if (limit) {
            url += `?limit=${limit}`;
        }

        const res = await fetch(url, { next: { revalidate: 3600 } });
        const products = await res.json();

        return NextResponse.json(products);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
}
