"use client";
import { ShoppingBag, Menu, Search } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-onyx/90 backdrop-blur-xl py-4 border-b border-white/5" : "bg-transparent py-8"
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <div className="text-2xl font-heading font-bold tracking-tighter">
                    STRIDE<span className="text-electric">.</span>
                </div>

                <div className="hidden md:flex items-center space-x-12 text-sm font-medium tracking-widest">
                    {['MEN', 'WOMEN', 'DROPS', 'TECH'].map((item) => (
                        <a key={item} href="#" className="relative group overflow-hidden">
                            <span className="block group-hover:-translate-y-full transition-transform duration-300">{item}</span>
                            <span className="absolute top-0 left-0 block translate-y-full group-hover:translate-y-0 transition-transform duration-300 text-electric">
                                {item}
                            </span>
                        </a>
                    ))}
                </div>

                <div className="flex items-center space-x-6">
                    <Search className="w-5 h-5 cursor-pointer hover:text-electric transition-colors" />
                    <div className="hidden md:flex items-center space-x-3 bg-white/5 px-5 py-2.5 rounded-full border border-white/10 hover:border-electric/50 transition-all cursor-pointer group hover:bg-white/10">
                        <ShoppingBag className="w-4 h-4 text-electric group-hover:scale-110 transition-transform" />
                        <span className="text-xs font-bold font-heading">SMART CART: $0.00</span>
                    </div>
                    <Menu className="w-6 h-6 md:hidden cursor-pointer" />
                </div>
            </div>
        </nav>
    );
}
