'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { NavigationMenu } from '@/components/NavigationMenu';
import { Plus, Gauge, Settings, ChevronRight, Car as CarIcon, User, ChevronDown, QrCode, ArrowLeft } from 'lucide-react';
import QRCode from 'react-qr-code';
import { GlobalFooter } from '@/components/GlobalFooter';

import { DecalModal } from '@/components/decal/DecalModal';

interface Car {
    id: number;
    make: string;
    model: string;
    year: string;
    trim: string;
    price: string;
    mileage: string;
    transmission: string;
    images: Array<{ url: string; type: string }>;
    activeDecal?: string;
}

export const ListView = ({ cars }: { cars: Car[] }) => {
    const [showDecalModal, setShowDecalModal] = useState(false);
    const [selectedDecal, setSelectedDecal] = useState<string | undefined>(undefined);
    const [currentSlide, setCurrentSlide] = useState(0);
    const scrollRef = React.useRef<HTMLDivElement>(null);
    const [isNavOpen, setIsNavOpen] = useState(false);

    const handleScroll = () => {
        if (scrollRef.current) {
            const index = Math.round(scrollRef.current.scrollLeft / scrollRef.current.clientWidth);
            setCurrentSlide(index);
        }
    };

    const handleQrClick = (e: React.MouseEvent, decal: string | undefined) => {
        e.preventDefault();
        e.stopPropagation();
        setSelectedDecal(decal);
        setShowDecalModal(true);
    };

    return (
        <div className="bg-black min-h-screen">
            {isNavOpen && <NavigationMenu onClose={() => setIsNavOpen(false)} />}
            {showDecalModal && (
                <DecalModal type={selectedDecal || 'none'} onClose={() => setShowDecalModal(false)} />
            )}

            {/* Main Content Wrapper for Reveal Effect */}
            <div className="relative z-10 bg-black shadow-2xl mb-[100vh] md:h-screen md:flex md:flex-col">

                {/* White Hero Header */}
                <div className="bg-white text-black p-6 md:p-8 lg:p-12 pb-12 md:pb-16 flex flex-col min-h-[80vh] md:min-h-0">
                    <div className="flex justify-between items-start mb-12">
                        <h1 className="text-2xl md:text-3xl font-black tracking-tighter">CSPEC_</h1>
                        <div className="flex items-center gap-6">
                            <Link href="/profile" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
                                <User size={24} />
                                <ChevronDown size={20} />
                            </Link>
                            <button onClick={() => setIsNavOpen(true)} className="text-xl font-bold hover:opacity-70 transition-opacity tracking-tight">+ MENU</button>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-16 flex-1">
                        <div>
                            <h2 className="text-[13.5vw] md:text-8xl lg:text-[10rem] font-black leading-[0.75] tracking-tighter mb-4 whitespace-nowrap">
                                CURBSPEC
                            </h2>
                            <p className="text-5xl md:text-2xl font-black uppercase tracking-tighter md:tracking-widest leading-[0.85] md:leading-normal mt-2">
                                PARK IT.<br className="md:hidden" /> TAG IT.<br className="md:hidden" /> SELL IT.
                            </p>
                        </div>

                        {/* QR Code Card */}
                        <div className="bg-black text-white p-6 rounded-3xl flex gap-10 items-center shadow-2xl w-full md:w-auto md:min-w-[450px] justify-between">
                            <div className="flex flex-col justify-between h-full min-h-[110px]">
                                <div>
                                    <p className="text-xs text-zinc-400 font-bold uppercase mb-1 tracking-wider">YOUR CURBSPEC</p>
                                    <p className="text-base font-bold leading-tight">Share Profile</p>
                                </div>
                                <span className="font-black tracking-tighter text-2xl opacity-50">CSPEC_</span>
                            </div>
                            <div className="bg-white p-3 rounded-xl shrink-0">
                                <QRCode
                                    size={90}
                                    style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                    value="https://curbspec.com/profile"
                                    viewBox={`0 0 256 256`}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Split Layout Section: Static My Cars + Scrollable List */}
                <div className="flex flex-col md:flex-row flex-1 md:overflow-hidden">

                    {/* Static 'My Cars' Card (Left) */}
                    <div className="w-full md:h-full md:w-auto flex-shrink-0">
                        <div className="block w-full h-full aspect-[3/4] md:aspect-[4/5] relative group overflow-hidden bg-[#9747FF] cursor-pointer">
                            {/* Card Link Overlay */}
                            <Link href="/sell" className="absolute inset-0 z-10">
                                <span className="sr-only">Go to Sell</span>
                            </Link>

                            {/* Image Background */}
                            <img src="https://static.wixstatic.com/media/3d98b8_f1417607cfc343a2b4c94662a3c5a6fb~mv2.jpeg/v1/fill/w_997,h_665,al_c,q_85,enc_avif,quality_auto/3E3CF797-6902-46BF-8F24-6806723EF42E_1_105_c.jpeg"
                                className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply grayscale-[20%] group-hover:grayscale-0 transition-all duration-700" alt="" />

                            {/* Bottom Gradient Overlay */}
                            <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none" />

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-8 z-20 pointer-events-none">
                                <h2 className="text-5xl font-black uppercase italic tracking-tighter text-white leading-[0.85] mb-2">
                                    MY<br />CARS
                                </h2>
                                <p className="text-2xl font-normal text-white uppercase tracking-tight mb-8">
                                    {cars.length} Vehicles
                                </p>

                                <div className="flex items-center justify-between border-t border-white/20 pt-4 text-xs font-bold text-zinc-300 uppercase tracking-wider">
                                    <span className="flex items-center gap-1 text-white">ADD NEW <Plus size={14} /></span>
                                    <Link href="/cars" className="flex items-center gap-1 text-white group-hover:translate-x-1 transition-transform z-30 pointer-events-auto">
                                        VIEW ALL <ChevronRight size={14} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Scrollable Car List (Right) */}
                    <div className="flex-1 relative group/carousel md:overflow-hidden">
                        <div
                            ref={scrollRef}
                            onScroll={handleScroll}
                            className="w-full h-full md:overflow-x-auto md:snap-x md:snap-mandatory md:scroll-smooth no-scrollbar"
                        >
                            <div className="flex flex-col md:flex-row md:h-full">
                                {cars.map((car, index) => (
                                    <div
                                        key={car.id}
                                        className="flex-shrink-0 w-full md:w-auto md:h-full aspect-[3/4] md:aspect-[4/5] relative group overflow-hidden border-t md:border-t-0 md:border-l border-white/10 bg-zinc-900 md:snap-center"
                                    >
                                        {/* Card Link Overlay */}
                                        <Link href={`/cars/${car.id}`} className="absolute inset-0 z-20">
                                            <span className="sr-only">View {car.year} {car.make}</span>
                                        </Link>

                                        {/* Full Height Image */}
                                        {car.images && car.images.length > 0 ? (
                                            car.images[0].type === 'video' ? (
                                                <video
                                                    src={car.images[0].url}
                                                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                                                    muted loop playsInline autoPlay controls={false}
                                                />
                                            ) : (
                                                <img src={car.images[0].url} alt={car.model} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                                            )
                                        ) : (
                                            <div className="w-full h-full bg-zinc-800 flex items-center justify-center">
                                                <CarIcon size={64} className="text-zinc-700" />
                                            </div>
                                        )}

                                        {/* QR Code Button Overlay */}
                                        <button
                                            onClick={(e) => handleQrClick(e, car.activeDecal)}
                                            className="absolute top-4 right-4 z-30 p-2 bg-black/40 backdrop-blur-md rounded-xl text-white hover:bg-white hover:text-black transition-all hover:scale-110 shadow-lg border border-white/10 group/qr"
                                        >
                                            <QrCode size={24} />
                                        </button>

                                        {/* Bottom Gradient Overlay */}
                                        <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none" />

                                        {/* Content */}
                                        <div className="absolute bottom-0 left-0 right-0 p-8 z-10 pointer-events-none">
                                            <h3 className="text-5xl font-black uppercase italic tracking-tighter text-white leading-[0.85] mb-2">
                                                {car.year} {car.make}
                                            </h3>
                                            <p className="text-2xl font-normal text-white uppercase tracking-tight mb-8">
                                                {car.model} {car.trim}
                                            </p>

                                            <div className="flex items-center justify-between border-t border-white/20 pt-4 text-xs font-bold text-zinc-300 uppercase tracking-wider">
                                                <div className="flex gap-4">
                                                    <span className="flex items-center gap-1"><Gauge size={14} className="text-white" /> {car.mileage} MI</span>
                                                    <span className="flex items-center gap-1"><Settings size={14} className="text-white" /> {car.transmission?.replace(/\s*\(\d+\s*pedals\)/i, '').toUpperCase() || 'AUTO'}</span>
                                                </div>
                                                <div className="flex items-center gap-1 text-white group-hover:translate-x-1 transition-transform">
                                                    VIEW DETAILS <ChevronRight size={14} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {/* Add New Listing Card */}
                                <div className="flex-shrink-0 w-full md:w-auto md:h-full aspect-[3/4] md:aspect-[4/5] relative group overflow-hidden border-t md:border-t-0 md:border-l border-white/10 bg-zinc-950 md:snap-center flex items-center justify-center cursor-pointer hover:bg-zinc-900 transition-colors">
                                    <Link href="/sell" className="absolute inset-0 z-20">
                                        <span className="sr-only">Add New Listing</span>
                                    </Link>
                                    <div className="flex flex-col items-center gap-6 opacity-40 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-105">
                                        <div className="w-20 h-20 rounded-full border-2 border-white/20 flex items-center justify-center group-hover:border-white group-hover:bg-white/10 transition-all">
                                            <Plus size={40} className="text-white" />
                                        </div>
                                        <span className="text-white font-black uppercase tracking-[0.2em] text-sm">Add New Listing</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Active Slide Indicator (Hidden) */}
                        <div className="hidden">
                            {cars.map((_, idx) => (
                                <div
                                    key={idx}
                                    className={`h-1 rounded-full transition-all duration-300 shadow-sm ${currentSlide === idx ? 'w-8 bg-white' : 'w-1.5 bg-white/40'}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Reveal Footer */}
            <GlobalFooter onMenuClick={() => setIsNavOpen(true)} />
        </div>
    );
};
