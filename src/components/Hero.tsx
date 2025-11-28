"use client";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-onyx">
            {/* Background Video Placeholder */}
            <div className="absolute inset-0 z-0 opacity-60">
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center scale-110 animate-pulse-slow" />
                <div className="absolute inset-0 bg-gradient-to-b from-onyx/30 via-transparent to-onyx" />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h1 className="text-6xl md:text-9xl font-heading font-black tracking-tighter mb-6 leading-none">
                        DEFY <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">GRAVITY</span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-light tracking-wide"
                >
                    Engineered for speed, designed for the streets. Experience the next evolution of kinetic elegance.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="flex flex-col md:flex-row items-center justify-center gap-6"
                >
                    <button className="group relative px-8 py-4 bg-electric text-white font-bold tracking-wider overflow-hidden skew-x-[-12deg] hover:bg-white hover:text-electric transition-colors duration-300">
                        <span className="block skew-x-[12deg]">SHOP THE DROP</span>
                    </button>

                    <button className="group flex items-center gap-3 px-8 py-4 border border-white/30 text-white font-bold tracking-wider hover:bg-white/10 transition-all duration-300 skew-x-[-12deg]">
                        <span className="block skew-x-[12deg] flex items-center gap-2">
                            VIEW TECHNOLOGY <Play className="w-3 h-3 fill-current" />
                        </span>
                    </button>
                </motion.div>
            </div>

            {/* Floating Elements */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 right-10 hidden md:block"
            >
                <div className="text-xs font-mono text-slate-500 rotate-90 origin-right tracking-widest">
                    SCROLL TO EXPLORE
                </div>
            </motion.div>
        </section>
    );
}
