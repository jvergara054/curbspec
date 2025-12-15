import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronRight, Ban, Info, Zap, Globe, Rotate3d } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import QRCode from 'react-qr-code';

interface DecalModalProps {
    type: string;
    onClose: () => void;
    qrValue?: string;
}

export const DecalModal = ({ type, onClose, qrValue = "https://curbspec.com" }: DecalModalProps) => {
    // Interaction State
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

    // Reset rotation when closed
    useEffect(() => {
        setRotate({ x: 0, y: 0 });
    }, [type]);

    const renderDecalContent = () => {
        switch (type) {
            case 'holo':
                return (
                    <div className="w-72 h-[450px] rounded-[6px] bg-gradient-to-br from-cyan-300 via-purple-300 to-yellow-200 p-6 shadow-[0_0_50px_rgba(255,255,255,0.2)] flex flex-col items-center justify-between relative overflow-hidden backface-hidden border border-white/20">
                        <div className="absolute top-4 left-4 right-4 flex justify-between">
                            <div className="h-2 w-2 rounded-full bg-black/20"></div>
                            <div className="h-2 w-2 rounded-full bg-black/20"></div>
                        </div>
                        <div className="w-full text-xs font-black text-center text-black/50 tracking-[0.3em] mt-8">TOKYO OLYMPICS</div>
                        <div className="text-8xl font-black text-black my-auto">水泳</div>
                        <div className="text-black font-black text-xl tracking-widest">+ SWIMMING +</div>
                        <div className="w-full border-t-2 border-dashed border-black/30 pt-6 mt-auto">
                            <div className="flex justify-between items-end">
                                <div className="text-black/60 text-[10px] font-mono leading-tight">
                                    GATE: 2<br />ROW: 11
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
                                    JUL 30<br />11:00
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'tag':
                return (
                    <div className="w-32 h-[480px] rounded-full bg-black border-[6px] border-white flex flex-col items-center justify-between py-8 shadow-[0_0_50px_rgba(255,255,255,0.2)] backface-hidden">
                        <div className="text-white"><Info size={32} /></div>
                        <div className="text-white text-3xl font-mono rotate-90 whitespace-nowrap tracking-[0.2em] flex-1 flex items-center justify-center">0058</div>
                        <div className="text-white text-[10px] uppercase tracking-widest mb-4 text-center">Scan to<br />See Manual</div>
                        <div className="w-20 h-20 bg-white p-2 rounded-xl flex items-center justify-center">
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
                        <div className="absolute inset-2 border border-white/20 rounded-full pointer-events-none"></div>
                        <Zap size={48} className="text-white" />
                        <div className="text-3xl font-black text-white tracking-widest uppercase italic">Dominate<br /><span className="text-sm tracking-normal font-normal text-zinc-400">Your Destiny</span></div>
                        <div className="w-24 h-24 bg-white flex items-center justify-center rounded-2xl p-2">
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
                        <div className="border-2 border-black rounded-full p-2">
                            <Globe size={40} className="text-black" />
                        </div>
                        <div className="text-xl font-black text-black tracking-tighter uppercase text-center leading-none">
                            Growcase<br />Simplexity<br />Service
                        </div>
                        <div className="w-24 h-24 border-2 border-black flex items-center justify-center rounded-lg bg-white p-2">
                            <QRCode
                                size={256}
                                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                value={qrValue}
                                viewBox={`0 0 256 256`}
                            />
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-6 animate-in fade-in duration-200" onClick={onClose}>
            <div className="relative animate-in zoom-in-95 duration-300 max-h-[90vh] w-full flex flex-col items-center" onClick={e => e.stopPropagation()}>
                <button
                    onClick={onClose}
                    className="absolute -top-12 right-0 md:-right-16 md:top-0 p-3 bg-zinc-800 text-white rounded-full hover:bg-white hover:text-black transition-colors z-10"
                >
                    <X size={24} />
                </button>

                <div
                    className="perspective-[1000px] cursor-grab active:cursor-grabbing py-12"
                    onMouseDown={(e: React.MouseEvent) => handleStart(e.clientX, e.clientY)}
                    onMouseMove={(e: React.MouseEvent) => handleMove(e.clientX, e.clientY)}
                    onMouseUp={handleEnd}
                    onMouseLeave={handleEnd}
                    onTouchStart={(e: React.TouchEvent) => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
                    onTouchMove={(e: React.TouchEvent) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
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
                                backgroundPosition: `${50 + (rotate.y / 2)}% ${50 + (rotate.x / 2)}%`
                            }}
                        />
                        {renderDecalContent()}
                    </div>
                </div>

                <div className="mt-8 w-full max-w-xs flex flex-col gap-4">
                    <div className="flex items-center justify-center gap-2 text-zinc-500 text-xs uppercase font-bold tracking-widest animate-pulse">
                        <Rotate3d size={16} /> Drag to rotate
                    </div>
                    <Button variant="primary" className="w-full" onClick={() => alert('Downloaded!')}>
                        Download Vector <ChevronRight size={20} />
                    </Button>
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
