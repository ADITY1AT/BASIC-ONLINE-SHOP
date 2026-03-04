import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request, { params }) {
    try {
        const { id } = await params;

        let product;

        // FakeStore API uses string IDs for single product like "1"
        // Our DB uses UUIDs. Let's see if we can find it by UUID first, but if the ID is a short string,
        // we might need a workaround for the mock data since we fetched Fake Store and saved it with UUIDs.
        product = await prisma.product.findUnique({
            where: { id: id }
        });

        if (!product) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        const formattedProduct = {
            id: product.id,
            title: product.title,
            price: product.price,
            description: product.description,
            category: product.category,
            image: product.image_url,
            rating: { rate: 4.5, count: product.stock_quantity }
        };

        return NextResponse.json(formattedProduct);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
    }
}
