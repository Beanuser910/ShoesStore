"use client";
import { Plus } from "lucide-react";

const PRODUCTS = [
    {
        id: 1,
        name: "STRIDE AERO V1",
        price: "$180",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2370&auto=format&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?q=80&w=2370&auto=format&fit=crop",
        category: "RUNNING"
    },
    {
        id: 2,
        name: "KINETIC BLAST",
        price: "$220",
        image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=2312&auto=format&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?q=80&w=2235&auto=format&fit=crop",
        category: "LIFESTYLE"
    },
    {
        id: 3,
        name: "URBAN DRIFT",
        price: "$160",
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=2298&auto=format&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=2225&auto=format&fit=crop",
        category: "STREET"
    },
    {
        id: 4,
        name: "VOID RUNNER",
        price: "$250",
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=2264&auto=format&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=2187&auto=format&fit=crop",
        category: "PERFORMANCE"
    },
];

export default function FeaturedDrops() {
    return (
        <section className="py-24 bg-[#1a1a1a] text-white overflow-hidden">
            <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
                <div>
                    <h2 className="text-4xl md:text-6xl font-heading font-bold mb-2">LATEST DROPS</h2>
                    <p className="text-slate-400">Limited edition releases.</p>
                </div>
                <button className="hidden md:block text-electric font-bold hover:text-white transition-colors">
                    VIEW ALL RELEASES
                </button>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory pb-12 px-6 gap-8 no-scrollbar">
                {PRODUCTS.map((product) => (
                    <div key={product.id} className="snap-center shrink-0 w-[300px] md:w-[400px] group relative cursor-pointer">
                        <div className="aspect-[3/4] bg-vapor rounded-2xl overflow-hidden relative mb-6">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover object-center transition-opacity duration-500 group-hover:opacity-0"
                            />
                            <img
                                src={product.hoverImage}
                                alt={`${product.name} on feet`}
                                className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                            />

                            <div className="absolute top-4 left-4 bg-onyx/80 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full">
                                {product.category}
                            </div>

                            <button className="absolute bottom-0 left-0 right-0 bg-electric text-white font-bold py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2">
                                <Plus className="w-5 h-5" /> QUICK ADD
                            </button>
                        </div>

                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-2xl font-heading font-bold mb-1 group-hover:text-electric transition-colors duration-300 origin-left group-hover:scale-105">
                                    {product.name}
                                </h3>
                                <p className="text-slate-400 text-sm">Available Now</p>
                            </div>
                            <span className="text-xl font-bold">{product.price}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
