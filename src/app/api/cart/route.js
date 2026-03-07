import { NextResponse } from 'next/server';

// Demo cart API - returns mock responses for portfolio demonstration
// In production, this would connect to a real database

export async function GET(request) {
    return NextResponse.json({ items: [], message: 'Cart is managed client-side via Redux for this demo.' });
}

export async function POST(request) {
    try {
        const { productId, quantity } = await request.json();
        return NextResponse.json({
            message: 'Item added to cart (demo mode)',
            cartItem: { productId, quantity }
        });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update cart' }, { status: 500 });
    }
}
