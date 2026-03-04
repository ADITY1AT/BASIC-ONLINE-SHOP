'use client';

import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, User, Cpu, LogOut } from 'lucide-react';
import { logout } from '@/store/authSlice';

export default function Navbar() {
    const totalQuantity = useSelector((state) => state.cart.totalQuantity);
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
        // Also might want to clear local storage if we are saving tokens there
        localStorage.removeItem('jwtToken');
    };

    return (
        <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-zinc-950/80 border-b border-cyan-500/30 shadow-[0_4px_30px_rgba(6,182,214,0.1)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <Cpu className="w-8 h-8 text-cyan-400 group-hover:text-cyan-300 transition-colors drop-shadow-[0_0_10px_rgba(6,182,214,0.8)]" />
                        <span className="font-bold text-xl tracking-tight text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">TechStore</span>
                    </Link>

                    {/* Links */}
                    <div className="flex items-center gap-8">
                        <Link href="/shop" className="text-zinc-300 hover:text-white transition-colors text-sm font-medium">
                            Shop
                        </Link>

                        {/* Cart Icon */}
                        <Link href="/cart" className="relative text-zinc-300 hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(6,182,214,0.8)] transition-all">
                            <ShoppingCart className="w-6 h-6" />
                            {totalQuantity > 0 && (
                                <span className="absolute -top-2 -right-2 bg-fuchsia-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center shadow-[0_0_10px_rgba(217,70,239,0.8)] border border-fuchsia-400">
                                    {totalQuantity}
                                </span>
                            )}
                        </Link>

                        {/* Auth / Profile */}
                        {isAuthenticated ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-zinc-400 hidden sm:block">
                                    Hello, {user?.username || 'User'}
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-1 text-zinc-300 hover:text-white transition-colors text-sm font-medium"
                                >
                                    <LogOut className="w-4 h-4" />
                                    <span className="hidden sm:block">Logout</span>
                                </button>
                            </div>
                        ) : (
                            <Link
                                href="/login"
                                className="flex items-center gap-2 bg-transparent border border-cyan-400 text-cyan-400 px-5 py-2 rounded-full text-sm font-bold hover:bg-cyan-400/10 hover:shadow-[0_0_15px_rgba(6,182,214,0.5)] transition-all"
                            >
                                <User className="w-4 h-4" />
                                Login
                            </Link>
                        )}

                    </div>
                </div>
            </div>
        </nav>
    );
}
