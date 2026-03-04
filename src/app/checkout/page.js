'use client';

import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { clearCart } from '@/store/cartSlice';
import { CheckCircle2, CreditCard, Lock, ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
    const { cartItems, totalAmount, totalQuantity } = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleCheckout = (e) => {
        e.preventDefault();
        if (cartItems.length === 0) {
            toast.error('Your cart is empty');
            return;
        }

        setLoading(true);

        // Simulate API call for payment
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
            dispatch(clearCart());
            toast.success('Payment successful!');
        }, 2000);
    };

    if (success) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] bg-zinc-950 px-4">
                <div className="bg-zinc-900 border border-zinc-800 p-10 rounded-3xl max-w-md w-full text-center shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-teal-500"></div>

                    <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                    </div>

                    <h1 className="text-3xl font-bold text-white mb-4">Order Confirmed!</h1>
                    <p className="text-zinc-400 mb-8 leading-relaxed">
                        Thank you for shopping with TechStore. We've received your order and will start processing it right away.
                    </p>

                    <Link
                        href="/shop"
                        className="inline-flex items-center justify-center w-full bg-zinc-800 hover:bg-zinc-700 text-white h-14 rounded-xl font-medium transition-colors"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link href="/cart" className="inline-flex items-center gap-2 text-zinc-400 hover:text-indigo-400 transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to Cart
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                {/* Checkout Form */}
                <div>
                    <h1 className="text-3xl font-bold text-white mb-8">Secure Checkout</h1>

                    <form onSubmit={handleCheckout} className="space-y-8">
                        <section>
                            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600/20 text-indigo-400 text-xs font-bold">1</span>
                                Shipping Details
                            </h2>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2 sm:col-span-1">
                                    <label className="block text-sm text-zinc-400 mb-1.5">First Name</label>
                                    <input required type="text" className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" placeholder="John" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <label className="block text-sm text-zinc-400 mb-1.5">Last Name</label>
                                    <input required type="text" className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" placeholder="Doe" />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-sm text-zinc-400 mb-1.5">Address</label>
                                    <input required type="text" className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" placeholder="123 Tech Lane" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <label className="block text-sm text-zinc-400 mb-1.5">City</label>
                                    <input required type="text" className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" placeholder="San Francisco" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <label className="block text-sm text-zinc-400 mb-1.5">ZIP Code</label>
                                    <input required type="text" className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" placeholder="94105" />
                                </div>
                            </div>
                        </section>

                        <div className="h-px bg-zinc-800"></div>

                        <section>
                            <h2 className="text-lg font-semibold text-white mb-4 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600/20 text-indigo-400 text-xs font-bold">2</span>
                                    Payment Method
                                </div>
                                <div className="flex items-center gap-1 text-zinc-500 text-xs uppercase font-semibold">
                                    <Lock className="w-3 h-3" /> Secure
                                </div>
                            </h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm text-zinc-400 mb-1.5">Card Number</label>
                                    <div className="relative">
                                        <input required type="text" className="w-full bg-zinc-900 border border-zinc-700 rounded-lg pl-11 pr-4 py-2.5 text-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" placeholder="0000 0000 0000 0000" maxLength="19" />
                                        <CreditCard className="w-5 h-5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm text-zinc-400 mb-1.5">Expiry</label>
                                        <input required type="text" className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2.5 text-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" placeholder="MM/YY" maxLength="5" />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-zinc-400 mb-1.5">CVC</label>
                                        <input required type="text" className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2.5 text-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" placeholder="123" maxLength="4" />
                                    </div>
                                </div>
                            </div>
                        </section>

                        <button
                            type="submit"
                            disabled={loading || cartItems.length === 0}
                            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white h-14 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                `Pay ${(totalAmount * 1.08).toFixed(2)}`
                            )}
                        </button>
                    </form>
                </div>

                {/* Order Preview */}
                <div>
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 md:p-8 sticky top-24">
                        <h3 className="text-xl font-bold text-white mb-6">Order Summary</h3>

                        <div className="flow-root mb-6">
                            <ul className="-my-4 divide-y divide-zinc-800">
                                {cartItems.map((item) => (
                                    <li key={item.id} className="flex items-center py-4">
                                        <div className="h-12 w-12 shrink-0 overflow-hidden text-sm bg-white rounded-md p-1">
                                            <img src={item.image} alt="" className="h-full w-full object-contain" />
                                        </div>
                                        <div className="ml-4 flex-1">
                                            <p className="text-sm font-medium text-white line-clamp-1">{item.title}</p>
                                            <p className="text-xs text-zinc-500">Qty: {item.quantity}</p>
                                        </div>
                                        <p className="ml-4 text-sm font-medium text-white tabular-nums">${item.totalPrice.toFixed(2)}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-3 text-sm text-zinc-400 border-t border-zinc-800 pt-6">
                            <div className="flex justify-between">
                                <p>Subtotal</p>
                                <p className="text-white tabular-nums">${totalAmount.toFixed(2)}</p>
                            </div>
                            <div className="flex justify-between">
                                <p>Shipping</p>
                                <p className="text-emerald-400">Free</p>
                            </div>
                            <div className="flex justify-between">
                                <p>Taxes</p>
                                <p className="text-white tabular-nums">${(totalAmount * 0.08).toFixed(2)}</p>
                            </div>
                            <div className="flex justify-between border-t border-zinc-800 pt-3 mt-3">
                                <p className="text-base font-bold text-white">Total</p>
                                <p className="text-xl font-bold text-indigo-400 tabular-nums">${(totalAmount * 1.08).toFixed(2)}</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
