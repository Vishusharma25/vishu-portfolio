// @ts-nocheck
"use client";

import { ShoppingBag, Search, Sparkles, Star, Tag, Filter, UserRound } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function ShopPlatform() {
  const [search, setSearch] = useState("");

  const products = [
    { id: 1, name: "Air Jordan 1 Retro High", price: 180, category: "Sneakers", rating: 4.8, stock: 12, img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&q=80" },
    { id: 2, name: "Yeezy Boost 350 V2", price: 230, category: "Sneakers", rating: 4.9, stock: 5, img: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=500&q=80" },
    { id: 3, name: "Off-White x Dunk Low", price: 450, category: "Limited", rating: 5.0, stock: 2, img: "https://images.unsplash.com/photo-1620806813872-84243ce7b5eb?w=500&q=80" },
    { id: 4, name: "Nike Air Max 270", price: 160, category: "Running", rating: 4.5, stock: 25, img: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=500&q=80" },
  ];

  return (
    <div className="p-10 text-white min-h-screen bg-background">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2 flex items-center gap-4">
            <ShoppingBag className="text-primary" size={36} /> E-Commerce Engine
          </h1>
          <p className="text-slate-400">Semantic Search & AI Recommended Products</p>
        </div>
        
        <div className="flex gap-4 items-center">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="AI Semantic Search..." 
              className="pl-12 pr-4 py-3 bg-surface border border-border rounded-full w-80 text-sm focus:border-primary outline-none transition-all"
            />
          </div>
          <button className="bg-surface border border-border hover:bg-white/5 p-3 rounded-full relative">
            <ShoppingCartIcon />
            <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">3</span>
          </button>
          <button className="bg-surface border border-border hover:bg-white/5 p-3 rounded-full">
            <UserRound size={20} />
          </button>
        </div>
      </div>

      {/* AI Recommendation Banner */}
      <div className="bg-gradient-to-r from-[#18181b] to-primary/20 border border-primary/30 rounded-2xl p-8 mb-10 relative overflow-hidden flex justify-between items-center">
        <div className="z-10 max-w-xl">
          <div className="flex items-center gap-2 text-primary font-bold mb-3 text-sm tracking-widest uppercase">
            <Sparkles size={16} /> Personalized For You
          </div>
          <h2 className="text-3xl font-extrabold mb-4">Based on your recent views, we recommend the Yeezy Boost 350 V2.</h2>
          <p className="text-slate-300 mb-6">Our Deep Learning recommendation engine has a 94% confidence score that you will love this exact colorway.</p>
          <button className="bg-white text-black px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2">
            View Recommendation <ArrowRightIcon />
          </button>
        </div>
        <div className="z-10 bg-black/40 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl skew-y-3 skew-x-[-10deg] rotate-6 absolute right-20 w-80">
          <img src={products[1].img} alt="Yeezy" className="rounded-lg w-full h-40 object-cover opacity-80 mix-blend-screen" />
        </div>
      </div>

      {/* Main Grid */}
      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <div className="w-64 flex-shrink-0 bg-surface border border-border p-6 rounded-xl h-fit">
          <h3 className="font-bold flex items-center gap-2 mb-6 border-b border-border pb-4"><Filter size={18}/> Global Filters</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-slate-400 mb-3 uppercase">Categories</p>
              <div className="space-y-2 text-sm text-slate-300">
                <label className="flex items-center gap-3 cursor-pointer hover:text-white"><input type="checkbox" defaultChecked className="accent-primary" /> Sneakers</label>
                <label className="flex items-center gap-3 cursor-pointer hover:text-white"><input type="checkbox" className="accent-primary" /> Streetwear</label>
                <label className="flex items-center gap-3 cursor-pointer hover:text-white"><input type="checkbox" className="accent-primary" /> Accessories</label>
              </div>
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(p => (
             <div key={p.id} className="bg-surface border border-border rounded-xl p-4 group hover:border-slate-500 transition-colors flex flex-col relative">
                <div className="absolute top-6 left-6 z-10 bg-black/60 backdrop-blur text-xs font-bold px-3 py-1 rounded-full">{p.category}</div>
                <div className="w-full h-56 bg-black relative rounded-lg overflow-hidden mb-4 border border-border">
                  <img src={p.img} alt={p.name} className="object-cover w-full h-full opacity-80 group-hover:scale-110 transition-transform duration-500 mix-blend-luminosity hover:mix-blend-normal" />
                </div>
                <h3 className="text-lg font-bold mb-1 leading-tight">{p.name}</h3>
                <div className="flex items-center gap-2 mb-4 text-sm text-slate-400">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" /> {p.rating} (124 reviews)
                </div>
                
                <div className="mt-auto flex items-center justify-between">
                  <div className="text-2xl font-black font-mono tracking-tighter">${p.price}</div>
                  <button className="bg-primary/20 text-primary border border-primary/30 hover:bg-primary hover:text-white p-3 rounded-lg transition-colors">
                    <ShoppingCartIcon size={18} />
                  </button>
                </div>
             </div>
          ))}
        </div>
      </div>
{/* Icons Helpers */}
    </div>
  );
}

const ShoppingCartIcon = ({size=20}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
const ArrowRightIcon = ({size=18}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
