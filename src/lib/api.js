import axios from 'axios';

const FAKE_STORE_BASE = 'https://fakestoreapi.com';

const api = axios.create({
    baseURL: typeof window === 'undefined' ? (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000') + '/api' : '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const fetchElectronics = async () => {
    const response = await axios.get(`${FAKE_STORE_BASE}/products/category/electronics`);
    return response.data;
};

export const fetchProductById = async (id) => {
    const response = await axios.get(`${FAKE_STORE_BASE}/products/${id}`);
    return response.data;
};

export const fetchAllProducts = async () => {
    const response = await axios.get(`${FAKE_STORE_BASE}/products`);
    return response.data;
};

export default api;
