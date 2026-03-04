import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const limit = searchParams.get('limit');
        const category = searchParams.get('category');
        // Fake store API supports ?limit=N

        let products;
        let queryOptions = {};

        if (category) {
            queryOptions.where = { category: { equals: category } };
        }

        if (limit) {
            queryOptions.take = parseInt(limit, 10);
        }

        products = await prisma.product.findMany(queryOptions);

        // Convert to exactly match FakeStore API structure to minimize frontend changes initially
        const formattedProducts = products.map(p => ({
            id: p.id,
            title: p.title,
            price: p.price,
            description: p.description,
            category: p.category,
            image: p.image_url,
            rating: { rate: 4.5, count: p.stock_quantity } // Fake ratings since faker DB doesn't have it
        }));

        return NextResponse.json(formattedProducts);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
}
