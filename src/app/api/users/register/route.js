import { NextResponse } from 'next/server';

// Demo register API - returns a mock response for portfolio demonstration
export async function POST(request) {
    try {
        const { name, email, password } = await request.json();

        if (!name || !email || !password) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Demo: always succeed for portfolio showcase
        return NextResponse.json({
            message: 'User registered successfully',
            user: { id: 'demo-' + Date.now(), name, email }
        }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Registration failed' }, { status: 500 });
    }
}
