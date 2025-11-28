"use client";
import { useState, useRef } from "react";
import { motion } from "framer-motion";

const HOTSPOTS = [
    { id: 1, x: 45, y: 45, label: "Carbon Fiber Plate", description: "Propulsive energy return for maximum speed." },
    { id: 2, x: 65, y: 65, label: "React Foam Sole", description: "Cloud-like cushioning that adapts to your stride." },
    { id: 3, x: 35, y: 30, label: "Breathable Knit", description: "Adaptive fit technology for superior comfort." },
];

export default function ProductSpinner() {
    const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <section className="py-32 bg-vapor relative overflow-hidden border-b border-onyx/5">
            <div className="container mx-auto px-6">
                <div className="mb-20 text-center">
                    <h2 className="text-4xl md:text-7xl font-heading font-bold text-onyx mb-6 tracking-tight">
                        THE <span className="text-electric">FLAGSHIP</span>
                    </h2>
                    <p className="text-slate-500 max-w-xl mx-auto text-lg">
                        Engineered precision. Hover over the points to discover the technology.
                    </p>
                </div>

                <div className="relative h-[600px] flex items-center justify-center" ref={containerRef}>
                    {/* Static Container with Float Animation */}
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="relative w-full max-w-4xl aspect-[4/3] flex items-center justify-center"
                    >
                        {/* Shoe Image */}
                        <img
                            src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=2400&auto=format&fit=crop"
                            alt="Stride Flagship Shoe"
                            className="w-full h-full object-contain drop-shadow-2xl select-none pointer-events-none"
                        />

                        {/* Hotspots */}
                        {HOTSPOTS.map((spot) => (
                            <div
                                key={spot.id}
                                className="absolute w-8 h-8 z-10 group"
                                style={{ top: `${spot.y}%`, left: `${spot.x}%` }}
                                onMouseEnter={() => setActiveHotspot(spot.id)}
                                onMouseLeave={() => setActiveHotspot(null)}
                            >
                                <div className="relative w-full h-full cursor-pointer">
                                    <div className="absolute inset-0 bg-electric rounded-full animate-ping opacity-75" />
                                    <div className="absolute inset-0 bg-electric rounded-full border-2 border-white shadow-lg transition-transform group-hover:scale-125" />
                                </div>

                                {activeHotspot === spot.id && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        className="absolute top-10 left-1/2 -translate-x-1/2 w-72 bg-white/95 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-slate-100 z-20 text-center"
                                    >
                                        <h4 className="font-bold text-onyx text-base mb-2 uppercase tracking-wider">{spot.label}</h4>
                                        <p className="text-sm text-slate-500 leading-relaxed">{spot.description}</p>
                                    </motion.div>
                                )}
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
