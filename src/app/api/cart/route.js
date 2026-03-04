import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_development_only';

function getUserFromToken(request) {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) return null;

    const token = authHeader.split(' ')[1];
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (e) {
        return null;
    }
}

export async function GET(request) {
    try {
        const user = getUserFromToken(request);
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        let cart = await prisma.cart.findUnique({
            where: { user_id: user.userId },
            include: {
                items: {
                    include: { product: true }
                }
            }
        });

        if (!cart) {
            cart = await prisma.cart.create({
                data: { user_id: user.userId },
                include: { items: { include: { product: true } } }
            });
        }

        // Format like frontend expects if needed, or pass directly
        return NextResponse.json(cart);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch cart' }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const user = getUserFromToken(request);
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { productId, quantity } = await request.json();

        if (!productId || !quantity) {
            return NextResponse.json({ error: 'Missing logic' }, { status: 400 });
        }

        // Find or create cart
        let cart = await prisma.cart.findUnique({ where: { user_id: user.userId } });
        if (!cart) {
            cart = await prisma.cart.create({ data: { user_id: user.userId } });
        }

        // Upsert CartItem
        const cartItem = await prisma.cartItem.upsert({
            where: {
                cart_id_product_id: {
                    cart_id: cart.id,
                    product_id: productId
                }
            },
            update: {
                quantity: quantity // Assuming frontend sends total quantity or diff, we use absolute quantity here
            },
            create: {
                cart_id: cart.id,
                product_id: productId,
                quantity: quantity
            }
        });

        return NextResponse.json({ message: 'Cart updated successfully', cartItem });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update cart' }, { status: 500 });
    }
}
