import Image from 'next/image';
import { Star, Truck, ShieldCheck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import AddToCartButton from '@/components/AddToCartButton';

async function getProduct(id) {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return res.json();
}

// Next.js params for App Router
export default async function ProductDetailPage({ params }) {
    const { id } = await params;

    const rawProduct = await getProduct(id);

    if (!rawProduct) {
        return <div className="text-center py-20 text-zinc-400">Product not found.</div>;
    }

    const product = {
        id: rawProduct.id,
        title: rawProduct.title,
        price: rawProduct.price,
        description: rawProduct.description,
        category: rawProduct.category,
        image: rawProduct.image,
        rating: rawProduct.rating || { rate: 4.5, count: 100 }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link href="/shop" className="inline-flex items-center gap-2 text-zinc-400 hover:text-indigo-400 transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to Shop
            </Link>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-0">

                    {/* Image Viewer */}
                    <div className="relative col-span-1 md:col-span-1 lg:col-span-2 bg-white flex items-center justify-center p-12 min-h-[400px]">
                        <Image
                            src={product.image}
                            alt={product.title}
                            width={500}
                            height={500}
                            className="object-contain h-full w-full max-h-[500px]"
                            priority
                        />
                    </div>

                    {/* Product Info */}
                    <div className="col-span-1 md:col-span-1 lg:col-span-3 p-8 lg:p-12 flex flex-col justify-center">

                        <div className="flex items-center gap-2 mb-4 text-sm font-medium text-indigo-400">
                            <span className="uppercase tracking-wider">{product.category}</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
                            {product.title}
                        </h1>

                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-3xl font-bold text-white">${product.price.toFixed(2)}</span>
                            <div className="h-6 w-px bg-zinc-700"></div>
                            <div className="flex items-center gap-1.5 text-zinc-300">
                                <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
                                <span className="font-semibold text-lg">{product.rating.rate}</span>
                                <span className="text-zinc-500 ml-1">({product.rating.count} reviews)</span>
                            </div>
                        </div>

                        <p className="text-lg text-zinc-400 mb-10 leading-relaxed">
                            {product.description}
                        </p>

                        {/* Interactive Client Component for Cart */}
                        <AddToCartButton product={product} />

                        {/* Features Strip Line */}
                        <div className="grid grid-cols-2 gap-4 mt-10 pt-8 border-t border-zinc-800">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-zinc-800 rounded-lg text-indigo-400">
                                    <Truck className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-white text-sm font-medium">Free Delivery</h4>
                                    <p className="text-zinc-500 text-xs">2-3 business days</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-zinc-800 rounded-lg text-cyan-400">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-white text-sm font-medium">1 Year Warranty</h4>
                                    <p className="text-zinc-500 text-xs">Official manufacturer coverage</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
