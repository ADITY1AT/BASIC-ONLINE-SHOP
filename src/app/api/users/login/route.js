import { NextResponse } from 'next/server';

// Demo login API - returns a mock token for portfolio demonstration
export async function POST(request) {
    try {
        const body = await request.json();
        const loginIdentifier = body.email || body.username;
        const password = body.password;

        if (!loginIdentifier || !password) {
            return NextResponse.json({ error: 'Missing credentials' }, { status: 400 });
        }

        // Demo: accept any credentials for portfolio showcase
        return NextResponse.json({
            token: 'demo_token_' + Date.now(),
            user: { id: 'demo-user', name: loginIdentifier, email: loginIdentifier, role: 'customer' }
        });
    } catch (error) {
        return NextResponse.json({ error: 'Login failed' }, { status: 500 });
    }
}
