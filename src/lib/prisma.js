// Fake Store API helper - no database required
const FAKE_STORE_BASE = 'https://fakestoreapi.com';

export async function getAllProducts() {
    const res = await fetch(`${FAKE_STORE_BASE}/products`, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
}

export async function getProductsByCategory(category) {
    const res = await fetch(`${FAKE_STORE_BASE}/products/category/${category}`, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
}

export async function getProductById(id) {
    const res = await fetch(`${FAKE_STORE_BASE}/products/${id}`, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error('Failed to fetch product');
    return res.json();
}

export async function getCategories() {
    const res = await fetch(`${FAKE_STORE_BASE}/products/categories`, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
}
