"use client";
import { motion } from "framer-motion";

export default function SectionDivider({ text }: { text?: string }) {
    return (
        <div className="w-full h-px bg-white/10 relative flex items-center justify-center overflow-hidden">
            {text && (
                <div className="absolute bg-onyx px-4 text-xs font-mono text-slate-500 tracking-[0.2em] uppercase">
                    {text}
                </div>
            )}
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-electric/50 to-transparent w-1/2"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
        </div>
    );
}
