'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import { ShoppingCart, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import { addToCart } from '@/store/cartSlice';
import { motion } from 'framer-motion';


export default function ProductCard({ product }) {
    const dispatch = useDispatch();

    const handleAddToCart = (e) => {
        e.preventDefault();
        dispatch(addToCart(product));
        toast.success(`${product.title.substring(0, 20)}... added to cart!`);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="h-full flex"
        >
            <Link href={`/product/${product.id}`} className="group flex flex-col w-full bg-zinc-950/80 backdrop-blur-sm border border-zinc-800 rounded-2xl overflow-hidden hover:border-fuchsia-500/50 shadow-lg hover:shadow-[0_0_20px_rgba(217,70,239,0.3)] transition-all duration-300">
                <div className="relative aspect-square w-full bg-white p-6 overflow-hidden border-b border-zinc-800/50 group-hover:border-fuchsia-500/30">
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-contain group-hover:scale-110 transition-transform duration-700 ease-out"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>

                <div className="flex flex-col flex-1 p-5">
                    <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-white line-clamp-2 text-sm group-hover:text-cyan-400 group-hover:drop-shadow-[0_0_5px_rgba(6,182,214,0.8)] transition-all">
                            {product.title}
                        </h3>
                        <span className="font-bold text-lg text-fuchsia-400 shrink-0 drop-shadow-[0_0_5px_rgba(217,70,239,0.8)]">
                            ${product.price.toFixed(2)}
                        </span>
                    </div>

                    <div className="flex items-center gap-1 mt-auto pb-4 text-sm text-zinc-400">
                        <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                        <span className="font-medium text-zinc-300">{product.rating.rate}</span>
                        <span>({product.rating.count} reviews)</span>
                    </div>

                    <button
                        onClick={handleAddToCart}
                        className="w-full bg-zinc-900 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-fuchsia-500 border border-zinc-700 hover:border-transparent text-white font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all mt-auto hover:shadow-[0_0_15px_rgba(217,70,239,0.6)]"
                    >
                        <ShoppingCart className="w-4 h-4" />
                        Add to Cart
                    </button>
                </div>
            </Link>
        </motion.div>
    );
}
