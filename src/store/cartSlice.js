import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const initialState = {
    cartItems: [],
    totalQuantity: 0,
    totalAmount: 0,
};

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addItem(state, action) {
            const newItem = action.payload;
            const existingItem = state.cartItems.find((item) => item.id === newItem.id);

            state.totalQuantity++;
            state.totalAmount += newItem.price;

            if (!existingItem) {
                state.cartItems.push({
                    id: newItem.id,
                    title: newItem.title,
                    price: newItem.price,
                    quantity: 1,
                    totalPrice: newItem.price,
                    image: newItem.image,
                });
            } else {
                existingItem.quantity++;
                existingItem.totalPrice += newItem.price;
            }
        },
        removeFromCart(state, action) {
            const id = action.payload;
            const existingItem = state.cartItems.find((item) => item.id === id);

            if (existingItem) {
                state.totalQuantity--;
                state.totalAmount -= existingItem.price;

                if (existingItem.quantity === 1) {
                    state.cartItems = state.cartItems.filter((item) => item.id !== id);
                } else {
                    existingItem.quantity--;
                    existingItem.totalPrice -= existingItem.price;
                }
            }
        },
        updateQuantity(state, action) {
            const { id, quantity } = action.payload;
            const existingItem = state.cartItems.find((item) => item.id === id);
            if (existingItem) {
                const diffQty = quantity - existingItem.quantity;
                state.totalQuantity += diffQty;
                state.totalAmount += diffQty * existingItem.price;
                existingItem.quantity = quantity;
                existingItem.totalPrice = quantity * existingItem.price;
            }
        },
        clearCart(state) {
            state.cartItems = [];
            state.totalQuantity = 0;
            state.totalAmount = 0;
        },
    },
});

export const { addItem, removeFromCart, updateQuantity, clearCart, setCart } = cartSlice.actions;

export const addToCart = (product) => async (dispatch, getState) => {
    dispatch(addItem(product));

    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('jwtToken');
        if (token) {
            try {
                const state = getState().cart;
                const item = state.cartItems.find(i => i.id === product.id);
                // The new DB uses our UUIDs, but Fake Store products use string IDs like "1". 
                // We seeded the Fake Store values with Fake Store IDs or UUIDs. Wait, Prisma used UUID for id!
                // Realistically, the Product ID is what the DB returns.
                await axios.post('/api/cart', {
                    productId: product.id,
                    quantity: item.quantity
                }, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
            } catch (error) {
                if (error.response?.status === 401) {
                    // Token is invalid/expired (likely an old FakeStore API token)
                    localStorage.removeItem('jwtToken');
                    dispatch({ type: 'auth/logout' });
                    console.warn('Session expired or invalid. Please log in again to sync your cart.');
                } else {
                    console.warn('Failed to sync cart to backend');
                }
            }
        }
    }
};

export default cartSlice.reducer;
