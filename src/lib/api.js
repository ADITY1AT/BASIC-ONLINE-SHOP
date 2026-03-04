import axios from 'axios';

const api = axios.create({
    baseURL: typeof window === 'undefined' ? (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000') + '/api' : '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const fetchElectronics = async () => {
    const response = await api.get('/products?category=electronics');
    return response.data;
};

export const fetchProductById = async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
};

export default api;
