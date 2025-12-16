import React, { useState } from 'react';
import Link from 'next/link';
import { X, ArrowRight } from 'lucide-react';

interface NavigationMenuProps {
    onClose: () => void;
}

export const NavigationMenu = ({ onClose }: NavigationMenuProps) => {
    const [isClosing, setIsClosing] = useState(false);

    const handleClose = () => {
        setIsClosing(true);
    };

    const onAnimationEnd = () => {
        if (isClosing) {
            onClose();
        }
    };

    return (
        <div
            className={`fixed inset-0 z-[100] bg-[#9747FF] text-white flex flex-col justify-between p-6 md:p-12 ${isClosing ? 'animate-slide-up' : 'animate-slide-down'}`}
            onAnimationEnd={onAnimationEnd}
        >
            {/* Header */}
            <div className="flex justify-between items-start">
                <h3 className="text-2xl font-black tracking-tighter">CSPEC_</h3>
                <button onClick={handleClose} className="text-xl font-bold hover:opacity-70 transition-opacity tracking-tight flex items-center gap-2">
                    CLOSE <X size={24} />
                </button>
            </div>

            {/* Menu Items */}
            <div className="flex flex-col gap-2 md:gap-4 flex-1 justify-center items-start">
                {[
                    { label: 'Home', href: '/' },
                    { label: 'Garage', href: '/profile' },
                    { label: 'Sell Your Car', href: '/sell' },
                    { label: 'About', href: '/about' },
                    { label: 'Contact', href: 'mailto:info@curbspec.com' },
                ].map((item, index) => (
                    <Link
                        key={item.label}
                        href={item.href}
                        onClick={handleClose}
                        className="group flex items-center gap-4 text-5xl md:text-8xl font-black uppercase tracking-tighter hover:translate-x-4 transition-transform leading-none"
                    >
                        {item.label}
                        <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity -ml-8 group-hover:ml-0" size={48} />
                    </Link>
                ))}
            </div>

            {/* Footer Info */}
            <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-end gap-4 text-xs font-bold uppercase tracking-wider opacity-60">
                <div className="flex gap-4">
                    <a href="#" className="hover:opacity-100">Instagram</a>
                    <a href="#" className="hover:opacity-100">YouTube</a>
                </div>
                <div>2024 ® Curbspec</div>
            </div>
        </div>
    );
};
