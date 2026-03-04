'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';
import { addToCart } from '@/store/cartSlice';

export default function AddToCartButton({ product }) {
    const [quantity, setQuantity] = useState(1);
    const dispatch = useDispatch();

    const handleAdd = () => {
        // We add it multiple times based on quantity, or just one call if slice supports quantity
        // Our cartSlice's addToCart adds 1, but we can iteratively add or modify slice to take Qty
        // Let's modify here to add single item with price, and then rely on Redux update logic, or just 1 by 1
        for (let i = 0; i < quantity; i++) {
            dispatch(addToCart(product));
        }
        toast.success(`${quantity} x ${product.title.substring(0, 20)}... added to your cart!`);
    };

    return (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-4">
            <div className="flex items-center justify-between border border-zinc-700 bg-zinc-900 rounded-xl overflow-hidden shadow-inner h-14 w-full sm:w-36 shrink-0">
                <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors font-medium text-lg"
                    aria-label="Decrease quantity"
                >
                    -
                </button>
                <span className="flex-1 text-center font-semibold text-white">
                    {quantity}
                </span>
                <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors font-medium text-lg"
                    aria-label="Increase quantity"
                >
                    +
                </button>
            </div>

            <button
                onClick={handleAdd}
                className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white h-14 px-8 rounded-xl font-semibold flex items-center justify-center gap-3 transition-colors shadow-lg shadow-indigo-600/20"
            >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
            </button>
        </div>
    );
}
