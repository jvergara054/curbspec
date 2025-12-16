'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Rotate3d, Check, ShoppingBag, Eye, EyeOff, PackageCheck, Minus, Plus, QrCode, Info } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import QRCode from 'react-qr-code';
import { updateCar } from '@/lib/api';
import { DecalNames, DecalVisuals } from '@/components/decal/DecalVisuals';
import { DecalOption } from '@/components/decal/DecalOption';

interface ManageDecalsViewProps {
    car: any;
}

const DECAL_TYPES = ['holo', 'tag', 'pill-cyber', 'pill-retro', 'none'];

export const ManageDecalsView = ({ car }: ManageDecalsViewProps) => {
    const router = useRouter();
    const [selectedType, setSelectedType] = useState(car.activeDecal || 'none');
    const [isSaving, setIsSaving] = useState(false);
    const [quantities, setQuantities] = useState<Record<string, number>>({});

    const getQty = (id: string) => quantities[id] || 0;
    const updateQty = (id: string, delta: number) => {
        setQuantities(prev => ({
            ...prev,
            [id]: Math.max(0, (prev[id] || 0) + delta)
        }));
    };

    // 3D Rotation State
    const [rotate, setRotate] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const startRef = useRef({ x: 0, y: 0 });

    const handleStart = (x: number, y: number) => {
        setIsDragging(true);
        startRef.current = { x, y };
    };

    const handleMove = (x: number, y: number) => {
        if (!isDragging) return;
        const dx = x - startRef.current.x;
        const dy = y - startRef.current.y;

        setRotate(prev => ({
            y: prev.y + dx * 0.5,
            x: Math.max(-45, Math.min(45, prev.x - dy * 0.5))
        }));

        startRef.current = { x, y };
    };

    const handleEnd = () => setIsDragging(false);

    // Reset rotation when type changes
    useEffect(() => {
        setRotate({ x: 0, y: 0 });
    }, [selectedType]);

    const handleSelect = async (type: string) => {
        setSelectedType(type);
        // Auto-save the selection
        try {
            await updateCar(car.id, { activeDecal: type });
            router.refresh();
        } catch (error) {
            console.error("Failed to update active decal", error);
        }
    };

    const qrValue = `https://curbspec.com/cars/${car.id}`;
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 30);
    const dateStr = expiryDate.toLocaleDateString();

    const renderDecalContent = (type: string) => {
        switch (type) {
            case 'holo':
                return (
                    <div className="w-72 h-[450px] rounded-[6px] bg-gradient-to-br from-cyan-300 via-purple-300 to-yellow-200 p-6 shadow-[0_0_50px_rgba(255,255,255,0.2)] flex flex-col items-center justify-between relative overflow-hidden backface-hidden border border-white/20">
                        <div className="absolute top-4 left-4 right-4 flex justify-between">
                            <div className="h-2 w-2 rounded-full bg-black/20"></div>
                            <div className="h-2 w-2 rounded-full bg-black/20"></div>
                        </div>
                        <div className="w-full text-xs font-black text-center text-black/50 tracking-[0.3em] mt-8">CURBSPEC OFFICIAL</div>
                        <div className="text-8xl font-black text-black my-auto opacity-20">CS</div>
                        <div className="text-black font-black text-xl tracking-widest">{car.make}</div>
                        <div className="w-full border-t-2 border-dashed border-black/30 pt-6 mt-auto">
                            <div className="flex justify-between items-end">
                                <div className="text-black/60 text-[10px] font-mono leading-tight">
                                    ID: {car.id}<br />YEAR: {car.year}<br />EXP: {dateStr}
                                </div>
                                <div className="h-20 w-20 bg-transparent flex items-center justify-center p-2 rounded-lg bg-black/5">
                                    <div style={{ height: "auto", margin: "0 auto", maxWidth: 64, width: "100%" }}>
                                        <QRCode
                                            size={256}
                                            style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                            value={qrValue}
                                            viewBox={`0 0 256 256`}
                                            bgColor="transparent"
                                            fgColor="rgba(0,0,0,0.6)"
                                        />
                                    </div>
                                </div>
                                <div className="text-black/60 text-[10px] font-mono leading-tight text-right">
                                    SCAN<br />ME
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'tag':
                return (
                    <div className="w-32 h-[480px] rounded-full bg-black border-[6px] border-white flex flex-col items-center justify-between py-8 shadow-[0_0_50px_rgba(255,255,255,0.2)] backface-hidden">
                        <div className="text-white"><Info size={32} /></div>
                        <div className="text-white text-3xl font-mono rotate-90 whitespace-nowrap tracking-[0.2em] flex-1 flex items-center justify-center">{car.model.substring(0, 4).toUpperCase()}</div>
                        <div className="flex flex-col items-center">
                            <div className="text-white text-[10px] uppercase tracking-widest text-center">Scan to<br />View</div>
                            <div className="text-white/50 text-[8px] font-mono mt-1">EXP: {dateStr}</div>
                        </div>
                        <div className="w-20 h-20 bg-white p-2 rounded-xl flex items-center justify-center mt-4">
                            <QRCode
                                size={256}
                                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                value={qrValue}
                                viewBox={`0 0 256 256`}
                            />
                        </div>
                    </div>
                );
            case 'pill-cyber':
                return (
                    <div className="w-full max-w-sm h-40 rounded-full bg-black border-4 border-white flex items-center justify-between px-8 shadow-[0_0_50px_rgba(255,255,255,0.2)] relative overflow-hidden backface-hidden">
                        {/* <div className="absolute inset-2 border border-white/20 rounded-full pointer-events-none"></div> */}
                        {/* <Zap size={48} className="text-white" /> */}
                        <div className="text-3xl font-black text-white tracking-widest uppercase italic text-right mr-4">{car.make}<br /><span className="text-sm tracking-normal font-normal text-zinc-400">{car.model}</span></div>
                        <div className="w-24 h-24 bg-white flex items-center justify-center rounded-2xl p-2 shrink-0">
                            <QRCode
                                size={256}
                                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                value={qrValue}
                                viewBox={`0 0 256 256`}
                            />
                        </div>
                    </div>
                );
            case 'pill-retro':
                return (
                    <div className="w-full max-w-sm h-40 rounded-full bg-[#f0f0f0] border-4 border-black flex items-center justify-between px-8 shadow-[0_0_50px_rgba(255,255,255,0.2)] backface-hidden">
                        {/* <div className="border-2 border-black rounded-full p-2">
                             <Globe size={40} className="text-black" />
                        </div> */}
                        <div className="text-xl font-black text-black tracking-tighter uppercase text-center leading-none">
                            {car.year}<br />{car.make}<br />{car.model}
                        </div>
                        <div className="w-24 h-24 border-2 border-black flex items-center justify-center rounded-lg bg-white p-2 shrink-0">
                            <QRCode
                                size={256}
                                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                value={qrValue}
                                viewBox={`0 0 256 256`}
                            />
                        </div>
                    </div>
                );
            case 'none':
                return <div className="text-zinc-500 font-bold text-xl">No active decal</div>;
            default:
                return null;
        }
    };

    return (
        <div className="flex flex-col md:flex-row h-screen bg-black text-white overflow-hidden">
            {/* Left Column: 3D Preview (Full Height) */}
            <div className="flex-1 relative bg-zinc-900/50 flex flex-col">
                <div className="absolute top-0 left-0 p-6 z-10 w-full flex items-center justify-between">
                    <button onClick={() => router.back()} className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors uppercase font-bold text-sm tracking-widest bg-black/20 backdrop-blur-md p-2 rounded-full px-4 border border-white/10">
                        <ChevronLeft size={20} /> Back
                    </button>
                    <h1 className="text-sm font-black uppercase tracking-tighter md:hidden">Manage Decals</h1>
                </div>

                <div className="flex-1 flex items-center justify-center overflow-hidden">
                    <div
                        className="perspective-[1000px] cursor-grab active:cursor-grabbing p-12 w-full flex items-center justify-center h-full"
                        onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
                        onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
                        onMouseUp={handleEnd}
                        onMouseLeave={handleEnd}
                        onTouchStart={(e) => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
                        onTouchMove={(e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
                        onTouchEnd={handleEnd}
                    >
                        <div
                            className="relative transition-transform duration-100 ease-out preserve-3d"
                            style={{
                                transform: `rotateY(${rotate.y}deg) rotateX(${-rotate.x}deg)`,
                                transformStyle: 'preserve-3d'
                            }}
                        >
                            <div
                                className="absolute inset-0 z-20 pointer-events-none rounded-[inherit] overflow-hidden"
                                style={{
                                    background: `linear-gradient(115deg, transparent 20%, rgba(255, 255, 255, 0.4) 40%, rgba(255, 255, 255, 0.6) 50%, rgba(255, 255, 255, 0.4) 60%, transparent 80%)`,
                                    backgroundSize: '200% 200%',
                                    mixBlendMode: 'overlay',
                                    opacity: 0.7,
                                    animation: 'shine 3s infinite linear',
                                    backgroundPosition: `${50 + (rotate.y / 2)}% ${50 + (rotate.x / 2)}%`,
                                    display: selectedType === 'none' ? 'none' : 'block'
                                }}
                            />
                            {renderDecalContent(selectedType)}
                        </div>
                    </div>

                    <div className="absolute bottom-6 flex items-center gap-2 text-zinc-500 text-xs uppercase font-bold tracking-widest animate-pulse pointer-events-none">
                        <Rotate3d size={16} /> Drag to rotate preview
                    </div>
                </div>
            </div>

            {/* Right Column: Order Summary & Selection */}
            <div className="w-full md:w-[500px] bg-black border-l border-zinc-800 flex flex-col overflow-y-auto">
                <div className="p-8 space-y-8 pb-32">
                    <div>
                        <h2 className="text-3xl font-black italic tracking-tighter uppercase text-white mb-2">Decal Lab</h2>
                        <p className="text-zinc-500">Manage your active decal or order new custom physicals.</p>
                    </div>

                    {/* Inventory */}
                    <div className="bg-zinc-900/50 p-6 rounded-[6px] border border-zinc-800 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-white p-2 rounded-[6px] text-black">
                                <QrCode size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold uppercase tracking-wider text-white leading-none">Your Inventory</h3>
                            </div>
                        </div>

                        {car.ownedDecals && car.ownedDecals.length > 0 ? (
                            <div className="space-y-3">
                                {car.ownedDecals.map((decal: any, i: number) => (
                                    <div key={i} className={`bg-zinc-900 rounded-[6px] p-4 border flex items-center justify-between transition-colors ${car.activeDecal === decal.design ? 'border-white' : 'border-zinc-800'}`}>
                                        <div className="flex items-center gap-4">
                                            <div className="pointer-events-none transform scale-75 origin-left">
                                                {DecalVisuals[decal.design]}
                                            </div>
                                            <div>
                                                <p className="font-bold text-white uppercase text-sm">{DecalNames[decal.design]}</p>
                                                <p className="text-xs text-zinc-500">
                                                    Qty: {decal.quantity} • {decal.orderedAt ? (() => {
                                                        const date = new Date(decal.orderedAt);
                                                        date.setDate(date.getDate() + 30);
                                                        return `Exp: ${date.toLocaleDateString()}`;
                                                    })() : 'Ordered'}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {car.activeDecal === decal.design ? (
                                                <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-white bg-white/10 px-2 py-1 rounded">
                                                    <Eye size={12} /> Live
                                                </span>
                                            ) : (
                                                <button type="button"
                                                    onClick={() => setSelectedType(decal.design)}
                                                    className="text-zinc-500 hover:text-white flex items-center gap-1 text-[10px] uppercase font-bold"
                                                >
                                                    <EyeOff size={12} /> Preview
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-zinc-900/50 p-4 rounded text-center border-2 border-dashed border-zinc-800"><p className="text-zinc-500 text-sm">No decals ordered yet.</p></div>
                        )}
                    </div>

                    {/* Selector */}
                    <section>
                        <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-6 border-b border-zinc-800 pb-2">Select Design</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {DECAL_TYPES.filter(id => id !== 'none').map(id => (
                                <DecalOption
                                    key={id}
                                    id={id}
                                    title={DecalNames[id]}
                                    price={id === 'none' ? '' : "$12"}
                                    selected={selectedType === id}
                                    onSelect={handleSelect}
                                    footer={(
                                        <div className="flex items-center gap-3 bg-zinc-900 rounded-full px-2 py-1 border border-zinc-700 mt-2" onClick={(e) => e.stopPropagation()}>
                                            <button type="button" onClick={() => updateQty(id, -1)} className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-white hover:bg-zinc-700 transition-colors"><Minus size={12} /></button>
                                            <span className="text-sm font-black text-white w-4 text-center">{getQty(id)}</span>
                                            <button type="button" onClick={() => updateQty(id, 1)} className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-white hover:bg-zinc-700 transition-colors"><Plus size={12} /></button>
                                        </div>
                                    )}
                                >
                                    <div className="pointer-events-none transform scale-90">
                                        {DecalVisuals[id]}
                                    </div>
                                </DecalOption>
                            ))}
                        </div>
                    </section>

                    {/* Order Controls */}

                </div>

                {/* Footer Buttons (Sticky Bottom) */}
                <div className="p-6 border-t border-zinc-800 bg-black/90 backdrop-blur sticky bottom-0 z-20">
                    <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-3">
                            <Button
                                className="w-full"
                                onClick={() => {
                                    const cartItems = Object.entries(quantities).filter(([_, q]) => q > 0);
                                    const itemsParam = cartItems.map(([id, q]) => `${id}:${q}`).join(',');
                                    router.push(`/cars/${car.id}/checkout?items=${itemsParam}`);
                                }}
                                disabled={Object.values(quantities).reduce((a, b) => a + b, 0) === 0}
                            >
                                {Object.values(quantities).reduce((a, b) => a + b, 0) > 0
                                    ? `Check Out ($${Object.values(quantities).reduce((a, b) => a + b, 0) * 12})`
                                    : 'Select Quantity to Order'} <ShoppingBag size={20} />
                            </Button>
                            <Button
                                variant="ghost"
                                className="w-full text-zinc-500 hover:text-white"
                                onClick={() => router.back()}
                            >
                                Cancel
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes shine {
                  0% { background-position: 200% 0%; }
                  100% { background-position: -200% 0%; }
                }
            `}</style>
        </div>
    );
};
