"use client";
import { ArrowRight } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-onyx text-white border-t border-white/10 pt-24 pb-12">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
                    <div className="md:col-span-5">
                        <h2 className="text-4xl font-heading font-bold mb-6">STRIDE.</h2>
                        <p className="text-slate-400 max-w-sm mb-8">
                            Redefining movement through kinetic elegance. Engineered for those who refuse to stand still.
                        </p>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="font-bold mb-6">SHOP</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li><a href="#" className="hover:text-electric transition-colors">New Arrivals</a></li>
                            <li><a href="#" className="hover:text-electric transition-colors">Best Sellers</a></li>
                            <li><a href="#" className="hover:text-electric transition-colors">Men</a></li>
                            <li><a href="#" className="hover:text-electric transition-colors">Women</a></li>
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="font-bold mb-6">SUPPORT</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li><a href="#" className="hover:text-electric transition-colors">Help Center</a></li>
                            <li><a href="#" className="hover:text-electric transition-colors">Returns</a></li>
                            <li><a href="#" className="hover:text-electric transition-colors">Size Guide</a></li>
                            <li><a href="#" className="hover:text-electric transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    <div className="md:col-span-3">
                        <h4 className="font-bold mb-6">STAY IN THE LOOP</h4>
                        <p className="text-slate-400 text-sm mb-4">
                            Sign up for 10% off your first pair and early access to drops.
                        </p>
                        <form className="flex border-b border-white/30 pb-2 group focus-within:border-electric transition-colors">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="bg-transparent w-full outline-none placeholder:text-slate-600 text-white"
                            />
                            <button className="text-electric font-bold hover:text-white transition-colors">
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-slate-600 text-sm">
                    <p>&copy; 2025 STRIDE. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
