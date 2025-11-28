"use client";
import { motion } from "framer-motion";

const FEATURES = [
    { title: "LIGHTWEIGHT", desc: "Featherlight construction for zero drag." },
    { title: "DURABLE", desc: "Reinforced materials built to last." },
    { title: "ADAPTIVE", desc: "Smart fabrics that move with you." },
];

export default function TechSpecs() {
    return (
        <section className="min-h-screen flex flex-col md:flex-row bg-white text-onyx">
            {/* Left: Macro Photography */}
            <div className="w-full md:w-1/2 h-[50vh] md:h-auto relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out" />
                <div className="absolute inset-0 bg-black/10" />
            </div>

            {/* Right: Kinetic Typography */}
            <div className="w-full md:w-1/2 flex flex-col justify-center p-12 md:p-24 bg-vapor">
                <h2 className="text-sm font-bold tracking-widest text-slate-500 mb-12 uppercase">
                    Technical Specifications
                </h2>

                <div className="space-y-16">
                    {FEATURES.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="group cursor-default"
                        >
                            <h3 className="text-5xl md:text-7xl font-heading font-black text-transparent [-webkit-text-stroke:1px_#0F0F0F] hover:text-onyx transition-colors duration-500 mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-lg md:text-xl text-slate-600 max-w-md font-light pl-2 border-l-2 border-electric/0 group-hover:border-electric transition-all duration-300">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
