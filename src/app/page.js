import prisma from '@/lib/prisma';
import ProductCard from '@/components/ProductCard';
import { ShieldCheck, Truck, Headphones } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/Animations';
import { Search } from 'lucide-react';



export default async function Home() {
  const products = await prisma.product.findMany({
    where: {
      category: {
        equals: 'electronics'
      }
    },
    // Map the database format to match what the component expects
  }).then(res => res.map(p => ({
    id: p.id,
    title: p.title,
    price: p.price,
    description: p.description,
    category: p.category,
    image: p.image_url,
    rating: { rate: 4.5, count: p.stock_quantity }
  })));

  // Sort by rating to simulate "bestsellers" and take top 4
  const bestSellers = [...products]
    .sort((a, b) => b.rating.rate - a.rating.rate)
    .slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 border-b border-cyan-500/30">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-5 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-cyan-500/5 backdrop-blur-[2px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 sm:py-40 relative z-10 flex flex-col items-center text-center">
          <FadeIn className="max-w-3xl flex flex-col items-center" direction="up">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight drop-shadow-[0_0_15px_rgba(6,182,214,0.5)]">
              The Next Era of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-purple-500 drop-shadow-[0_0_20px_rgba(217,70,239,0.8)]">
                Premium Tech
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-zinc-300 mb-10 max-w-xl">
              Discover our curated collection of high-performance electronics. From ultra-wide monitors to ultra-fast drives, upgrade your setup today.
            </p>

            {/* Search Bar */}
            <form action="/shop" className="w-full max-w-lg mb-10 relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-fuchsia-500 rounded-full blur opacity-50 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative flex items-center bg-zinc-950 rounded-full border border-zinc-800 p-2 shadow-2xl">
                <Search className="w-6 h-6 text-cyan-400 ml-4 shrink-0" />
                <input
                  type="text"
                  name="q"
                  placeholder="Search for laptops, monitors, drives..."
                  className="w-full bg-transparent border-none outline-none text-white px-4 py-2 placeholder-zinc-500 font-medium"
                />
                <button type="submit" className="bg-gradient-to-r from-cyan-500 to-fuchsia-500 hover:from-cyan-400 hover:to-fuchsia-400 text-white font-bold py-2.5 px-6 rounded-full transition-all shadow-[0_0_15px_rgba(6,182,214,0.6)]">
                  Search
                </button>
              </div>
            </form>

            <div className="flex gap-4">
              <Link
                href="/shop"
                className="bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 px-8 py-3.5 rounded-full font-medium transition-colors shadow-[0_0_15px_rgba(6,182,214,0.3)] hover:shadow-[0_0_25px_rgba(6,182,214,0.6)]"
              >
                Explore Shop
              </Link>
              <Link
                href="#bestsellers"
                className="bg-zinc-800/80 hover:bg-zinc-700 backdrop-blur-sm text-white px-8 py-3.5 rounded-full font-medium transition-colors border border-zinc-700"
              >
                View Bestsellers
              </Link>
            </div>
          </FadeIn>

        </div>
      </section>

      {/* Features Strip */}
      <section className="border-y border-zinc-800 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-zinc-800">
            <StaggerItem className="flex flex-col items-center md:items-start md:pl-8 gap-3 pt-6 md:pt-0 first:pt-0 first:pl-0">
              <Truck className="w-8 h-8 text-indigo-400" />
              <div>
                <h3 className="text-white font-semibold mb-1">Free Shipping</h3>
                <p className="text-zinc-400 text-sm">On all orders over $150</p>
              </div>
            </StaggerItem>
            <StaggerItem className="flex flex-col items-center md:items-start md:pl-8 gap-3 pt-6 md:pt-0">
              <Headphones className="w-8 h-8 text-cyan-400" />
              <div>
                <h3 className="text-white font-semibold mb-1">24/7 Tech Support</h3>
                <p className="text-zinc-400 text-sm">Expert help always available</p>
              </div>
            </StaggerItem>
            <StaggerItem className="flex flex-col items-center md:items-start md:pl-8 gap-3 pt-6 md:pt-0">
              <ShieldCheck className="w-8 h-8 text-emerald-400" />
              <div>
                <h3 className="text-white font-semibold mb-1">Secure Checkout</h3>
                <p className="text-zinc-400 text-sm">100% protected payments</p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Bestsellers Section */}
      <section id="bestsellers" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <FadeIn className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Bestsellers of the Week</h2>
            <p className="text-zinc-400">Our highest-rated tech gear chosen by customers.</p>
          </div>
          <Link href="/shop" className="hidden sm:inline-flex text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
            View all products &rarr;
          </Link>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </StaggerContainer>

        <div className="mt-10 sm:hidden text-center">
          <Link href="/shop" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
            View all products &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
