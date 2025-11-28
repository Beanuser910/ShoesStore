"use client";
import { Instagram, ShoppingBag } from "lucide-react";

const POSTS = [
    { id: 1, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2000&auto=format&fit=crop", user: "@alex_run" },
    { id: 2, image: "https://images.unsplash.com/photo-1483909796554-bb0051ab60ad?q=80&w=2000&auto=format&fit=crop", user: "@sarah_style" },
    { id: 3, image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2670&auto=format&fit=crop", user: "@urban_walker" },
    { id: 4, image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=2000&auto=format&fit=crop", user: "@night_runner" },
];

export default function SocialProof() {
    return (
        <section className="py-24 bg-[#0a0a0a] text-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-heading font-bold mb-4">
                            THE <span className="text-electric">HYPE</span>
                        </h2>
                        <p className="text-slate-400 max-w-md">
                            Join the movement. Tag @STRIDE for a chance to be featured.
                        </p>
                    </div>
                    <div className="flex items-center gap-2 text-electric font-bold mt-6 md:mt-0 cursor-pointer hover:text-white transition-colors">
                        <Instagram className="w-5 h-5" /> FOLLOW US
                    </div>
                </div>

                <div className="columns-1 md:columns-2 lg:columns-4 gap-6 space-y-6">
                    {POSTS.map((post) => (
                        <div key={post.id} className="relative group break-inside-avoid overflow-hidden rounded-xl">
                            <img
                                src={post.image}
                                alt={`Post by ${post.user}`}
                                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
                                <span className="font-bold tracking-wider">{post.user}</span>
                                <button className="bg-white text-onyx px-6 py-2 rounded-full font-bold text-sm hover:bg-electric hover:text-white transition-colors flex items-center gap-2">
                                    <ShoppingBag className="w-4 h-4" /> SHOP LOOK
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
