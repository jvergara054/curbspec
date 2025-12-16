import React from 'react';
import Link from 'next/link';
import { ArrowLeft, QrCode, User, ChevronDown } from 'lucide-react';

interface GlobalFooterProps {
    onMenuClick?: () => void;
}

export const GlobalFooter = ({ onMenuClick }: GlobalFooterProps) => {
    return (
        <footer className="fixed bottom-0 inset-x-0 h-screen z-0 bg-[#ff2836] text-white p-6 md:p-12 flex flex-col justify-between">
            <div className="flex justify-between items-start">
                <h3 className="text-2xl font-black tracking-tighter">CSPEC_</h3>
                <div className="flex items-center gap-6">
                    <Link href="/profile" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
                        <User size={24} />
                        <ChevronDown size={20} />
                    </Link>
                    <button onClick={onMenuClick} className="text-xl font-bold hover:opacity-70 transition-opacity tracking-tight">+ MENU</button>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center flex-1 text-center">
                <div className="mb-4">
                    <QrCode size={32} className="opacity-50 mx-auto" />
                </div>
                <p className="text-sm font-bold uppercase tracking-widest opacity-70 mb-2">The Modern Enthusiast Platform</p>
                <h1 className="text-[15vw] leading-[0.8] font-black tracking-tighter uppercase relative">
                    Curbspec
                    <span className="absolute top-0 -right-4 md:-right-8 text-xl md:text-4xl font-normal">®</span>
                </h1>

                <div className="mt-16 w-full max-w-md mx-auto">
                    <p className="text-lg font-serif italic mb-6 opacity-90">Keep in the loop. Be the first to know about new listings.</p>
                    <div className="relative border-b-2 border-white/30 hover:border-white transition-colors">
                        <input
                            type="email"
                            placeholder="YOUR EMAIL"
                            className="w-full bg-transparent py-3 text-xl font-bold uppercase placeholder:text-white/40 focus:outline-none"
                        />
                        <button className="absolute right-0 top-1/2 -translate-y-1/2 hover:translate-x-2 transition-transform">
                            <ArrowLeft className="rotate-180" size={24} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-end gap-8 text-xs font-bold uppercase tracking-wider opacity-60">
                <div className="flex flex-col gap-2">
                    <span>(socials)</span>
                    <div className="flex gap-4">
                        <a href="#" className="hover:opacity-100">IG</a>
                        <a href="#" className="hover:opacity-100">YT</a>
                        <a href="#" className="hover:opacity-100">FB</a>
                    </div>
                </div>

                <div className="text-center md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-12">
                    2024 ® Real Always Wins
                </div>

                <div className="flex flex-col gap-2 text-right">
                    <span>(contact)</span>
                    <a href="mailto:info@curbspec.com" className="hover:opacity-100 lowercase">info@curbspec.com</a>
                </div>
            </div>
        </footer>
    );
};
