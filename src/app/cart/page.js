'use client';

import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeFromCart, clearCart } from '@/store/cartSlice';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, ArrowRight, ShoppingCart, Minus, Plus } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/Animations';


export default function CartPage() {
    const { cartItems, totalAmount, totalQuantity } = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    if (cartItems.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
                <div className="text-center">
                    <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShoppingCart className="w-12 h-12 text-zinc-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
                    <p className="text-zinc-400 mb-8">Looks like you haven't added any tech yet.</p>
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 rounded-full font-medium transition-colors"
                    >
                        Start Shopping
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <FadeIn className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" direction="up">
            <h1 className="text-3xl font-bold text-white mb-10">Shopping Cart ({totalQuantity})</h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                {/* Cart Items */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden p-6">
                        <div className="flow-root">
                            <ul className="divide-y divide-zinc-800 -my-6">
                                {cartItems.map((item) => (
                                    <li key={item.id} className="flex py-6">
                                        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-white border border-zinc-800 p-2">
                                            <div className="relative w-full h-full">
                                                <Image
                                                    src={item.image}
                                                    alt={item.title}
                                                    fill
                                                    className="object-contain"
                                                />
                                            </div>
                                        </div>

                                        <div className="ml-6 flex flex-1 flex-col justify-center">
                                            <div className="flex justify-between text-base font-medium text-white mb-1">
                                                <h3 className="line-clamp-2 max-w-[80%] pr-4 hover:text-indigo-400 transition-colors">
                                                    <Link href={`/product/${item.id}`}>{item.title}</Link>
                                                </h3>
                                                <p className="ml-4 tabular-nums block font-bold text-indigo-400">${item.totalPrice.toFixed(2)}</p>
                                            </div>
                                            <p className="mt-1 text-sm text-zinc-500 mb-4">${item.price.toFixed(2)} each</p>

                                            <div className="flex flex-1 items-center justify-between text-sm">
                                                {/* Quantity UI */}
                                                <div className="flex items-center border border-zinc-700 bg-zinc-950 rounded-lg overflow-hidden h-9">
                                                    <button
                                                        onClick={() => {
                                                            if (item.quantity > 1) {
                                                                dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
                                                            } else {
                                                                dispatch(removeFromCart(item.id));
                                                            }
                                                        }}
                                                        className="w-9 h-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                                                    >
                                                        <Minus className="w-3.5 h-3.5" />
                                                    </button>
                                                    <span className="w-10 text-center font-medium text-white tabular-nums border-x border-zinc-800">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                                                        className="w-9 h-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                                                    >
                                                        <Plus className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>

                                                <div className="flex">
                                                    <button
                                                        type="button"
                                                        onClick={() => dispatch(removeFromCart(item.id))}
                                                        className="font-medium text-rose-500 hover:text-rose-400 flex items-center gap-1.5 transition-colors p-2 -mr-2 rounded-lg hover:bg-rose-500/10"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                        <span className="hidden sm:inline">Remove</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <button
                            onClick={() => dispatch(clearCart())}
                            className="text-sm font-medium text-zinc-500 hover:text-zinc-300 transition-colors"
                        >
                            Clear Cart
                        </button>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-4">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sticky top-24 shadow-xl">
                        <h2 className="text-lg font-bold text-white mb-6">Order Summary</h2>

                        <div className="space-y-4 text-sm text-zinc-300">
                            <div className="flex justify-between">
                                <p>Subtotal ({totalQuantity} items)</p>
                                <p className="font-medium tabular-nums text-white">${totalAmount.toFixed(2)}</p>
                            </div>
                            <div className="flex justify-between">
                                <p>Shipping estimate</p>
                                <p className="font-medium text-emerald-400">Free</p>
                            </div>
                            <div className="flex justify-between">
                                <p>Tax estimate</p>
                                <p className="font-medium tabular-nums text-white">${(totalAmount * 0.08).toFixed(2)}</p>
                            </div>
                        </div>

                        <div className="border-t border-zinc-800 pt-4 mt-6">
                            <div className="flex justify-between mb-8">
                                <p className="text-base font-bold text-white">Order Total</p>
                                <p className="text-xl font-bold text-indigo-400 tabular-nums">
                                    ${(totalAmount * 1.08).toFixed(2)}
                                </p>
                            </div>

                            <Link
                                href="/checkout"
                                className="w-full bg-white hover:bg-zinc-200 text-zinc-950 px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]"
                            >
                                Proceed to Checkout
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </FadeIn>
    );
}
