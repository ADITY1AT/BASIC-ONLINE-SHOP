'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { fetchElectronics } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import { Loader2, SlidersHorizontal, SearchX } from 'lucide-react';

import { FadeIn, StaggerContainer } from '@/components/Animations';


function ShopContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q') || '';
    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);
    const [sortOrder, setSortOrder] = useState('default');

    useEffect(() => {
        async function loadProducts() {
            try {
                const data = await fetchElectronics();
                setProducts(data);
            } catch (error) {
                console.error('Failed to load products', error);
            } finally {
                setLoading(false);
            }
        }
        loadProducts();
    }, []);

    // Filter & Sort Logic
    const filteredProducts = products.filter(p => p.title.toLowerCase().includes(query.toLowerCase()));

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortOrder === 'low-high') return a.price - b.price;
        if (sortOrder === 'high-low') return b.price - a.price;
        return 0; // default order
    });


    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
                <div className="flex flex-col items-center gap-4 text-zinc-400">
                    <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
                    <p>Loading catalog...</p>
                </div>
            </div>
        );
    }

    return (
        <FadeIn className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" direction="up">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Shop Electronics</h1>
                    <p className="text-zinc-400">Browse our complete collection of {products.length} premium tech items.</p>
                </div>

                {/* Sort Filter */}
                <div className="flex items-center gap-3">
                    <SlidersHorizontal className="w-5 h-5 text-zinc-400" />
                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="bg-zinc-900 border border-zinc-700 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 p-2.5 outline-none"
                    >
                        <option value="default">Sort by: Default</option>
                        <option value="low-high">Price: Low to High</option>
                        <option value="high-low">Price: High to Low</option>
                    </select>
                </div>
            </div>

            {sortedProducts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center col-span-full">
                    <SearchX className="w-16 h-16 text-zinc-600 mb-4" />
                    <h2 className="text-xl font-bold text-white mb-2">No products found</h2>
                    <p className="text-zinc-500">We couldn't find anything matching "{query}"</p>
                </div>
            ) : (
                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {sortedProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </StaggerContainer>
            )}
        </FadeIn>
    );
}

export default function ShopPage() {
    return (
        <Suspense fallback={
            <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
                <Loader2 className="w-10 h-10 animate-spin text-cyan-500 drop-shadow-[0_0_10px_rgba(6,182,214,0.8)]" />
            </div>
        }>
            <ShopContent />
        </Suspense>
    );
}
