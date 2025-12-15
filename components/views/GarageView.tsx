'use client';

import React from 'react';
import Link from 'next/link';
import { Gauge, Settings, ChevronRight, Car as CarIcon, User, ChevronDown, QrCode as QrIcon } from 'lucide-react';
import QRCode from 'react-qr-code';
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

export const GarageView = ({ cars }: { cars: Car[] }) => {
    const [showDecalModal, setShowDecalModal] = React.useState(false);
    const [selectedDecal, setSelectedDecal] = React.useState<string | undefined>(undefined);

    const handleQrClick = (e: React.MouseEvent, decal: string | undefined) => {
        e.preventDefault();
        e.stopPropagation();
        setSelectedDecal(decal);
        setShowDecalModal(true);
    };

    return (
        <div className="bg-white min-h-screen">
            {showDecalModal && (
                <DecalModal type={selectedDecal || 'none'} onClose={() => setShowDecalModal(false)} />
            )}

            {/* Header */}
            <header className="relative bg-[#9747FF] overflow-hidden text-white min-h-[75vh] md:min-h-[450px]">
                {/* Background Image */}
                <img
                    src="https://static.wixstatic.com/media/3d98b8_f1417607cfc343a2b4c94662a3c5a6fb~mv2.jpeg/v1/fill/w_997,h_665,al_c,q_85,enc_avif,quality_auto/3E3CF797-6902-46BF-8F24-6806723EF42E_1_105_c.jpeg"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply grayscale-[20%]"
                    alt="Header Background"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

                <div className="absolute inset-0 p-6 md:p-8 lg:px-12 flex flex-col justify-between z-10">
                    <div className="flex justify-between items-start">
                        <Link href="/" className="text-2xl md:text-3xl font-black tracking-tighter hover:opacity-80 transition-opacity">CSPEC_</Link>
                        <Link href="/profile" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
                            <User size={24} />
                            <ChevronDown size={20} />
                        </Link>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-8 pb-12 md:pb-8 w-full">
                        <div className="w-full text-left md:w-auto">
                            <h1 className="text-7xl md:text-8xl lg:text-9xl font-black uppercase italic tracking-tighter leading-[0.85] mb-6 md:mb-2">
                                MY<br />CARS
                            </h1>
                        </div>

                        {/* QR Code Card */}
                        <div className="bg-black text-white p-6 rounded-3xl flex gap-10 items-center shadow-2xl w-full md:w-auto min-w-[380px] justify-between border border-white/10 text-left">
                            <div className="flex flex-col justify-between h-full min-h-[90px]">
                                <div>
                                    <p className="text-[10px] text-zinc-400 font-bold uppercase mb-0.5 tracking-wider">YOUR CURBSPEC</p>
                                    <p className="text-sm font-bold leading-tight text-white/90">Share Profile</p>
                                </div>
                                <h3 className="text-3xl font-black uppercase leading-none mt-3 tracking-tighter text-white">
                                    PARK IT.<br />TAG IT.<br />SELL IT.
                                </h3>
                            </div>
                            <div className="bg-white p-2.5 rounded-xl shrink-0">
                                <QRCode
                                    size={80}
                                    style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                    value="https://curbspec.com/profile"
                                    viewBox={`0 0 256 256`}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Grid Content */}
            <main className="p-6 md:p-8 lg:p-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {cars.map(car => (
                        <div
                            key={car.id}
                            className="w-full aspect-[4/3] md:aspect-[4/3] relative group overflow-hidden bg-zinc-900 shadow-xl"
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
                                <QrIcon size={20} />
                            </button>

                            {/* Bottom Gradient Overlay */}
                            <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none" />

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 z-10 pointer-events-none">
                                <h3 className="text-3xl md:text-4xl font-black uppercase italic tracking-tighter text-white leading-[0.85] mb-1">
                                    {car.year} {car.make}
                                </h3>
                                <p className="text-lg md:text-xl font-normal text-white uppercase tracking-tight mb-6">
                                    {car.model} {car.trim}
                                </p>

                                <div className="flex items-center justify-between border-t border-white/20 pt-3 text-[10px] sm:text-xs font-bold text-zinc-300 uppercase tracking-wider">
                                    <div className="flex gap-3 md:gap-4">
                                        <span className="flex items-center gap-1"><Gauge size={12} className="text-white" /> {car.mileage} MI</span>
                                        <span className="flex items-center gap-1"><Settings size={12} className="text-white" /> {car.transmission?.replace(/\s*\(\d+\s*pedals\)/i, '').toUpperCase() || 'AUTO'}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-white group-hover:translate-x-1 transition-transform">
                                        VIEW DETAILS <ChevronRight size={12} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};
