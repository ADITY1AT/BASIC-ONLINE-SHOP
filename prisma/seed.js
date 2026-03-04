const { PrismaClient } = require('@prisma/client');
const axios = require('axios');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    console.log('Start seeding...');

    // Create an admin user first
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const adminUser = await prisma.user.upsert({
        where: { email: 'admin@techstore.com' },
        update: {},
        create: {
            name: 'Admin User',
            email: 'admin@techstore.com',
            password_hash: hashedPassword,
            role: 'admin',
        },
    });
    console.log(`Created admin user: ${adminUser.email}`);

    // Fetch products from Fake Store API
    try {
        const { data: products } = await axios.get('https://fakestoreapi.com/products');

        console.log(`Fetched ${products.length} products from Fake Store API.`);

        for (const p of products) {
            // Create products in the DB
            const product = await prisma.product.create({
                data: {
                    title: p.title,
                    description: p.description,
                    price: p.price,
                    category: p.category,
                    image_url: p.image,
                    stock_quantity: Math.floor(Math.random() * 50) + 10, // Random stock between 10 and 60
                },
            });
            console.log(`Created product: ${product.title}`);
        }

        console.log('Seeding finished successfully!');
    } catch (error) {
        console.error('Error fetching from Fake Store:', error.message);
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
