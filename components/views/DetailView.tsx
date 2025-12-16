'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    ArrowLeft, Share2, MoreHorizontal, Edit2, Trash2, ChevronRight, DollarSign, Gauge, Settings,
    Car as CarIcon, Sparkles, ShieldCheck, Palette, FileText, Info, MapPin, ExternalLink, MessageCircle, QrCode,
    Eye, EyeOff, PackageCheck, User, ChevronDown, Play, Pause, LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DecalVisuals, DecalNames } from '@/components/decal/DecalVisuals';
import { DecalModal } from '@/components/decal/DecalModal';
import { GalleryModal } from '@/components/gallery/GalleryModal';
import { deleteCar, updateCar } from '@/lib/api';
import QRCode from 'react-qr-code';
import { GlobalFooter } from '@/components/GlobalFooter';
import { NavigationMenu } from '@/components/NavigationMenu';

const apiKey = "";

const TiltCard = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [transform, setTransform] = useState("");

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        const x = (e.clientX - left - width / 2) / 10;
        const y = (e.clientY - top - height / 2) / 10;
        setTransform(`perspective(800px) rotateY(${x}deg) rotateX(${-y}deg) scale3d(1.05, 1.05, 1.05)`);
    };

    const handleMouseLeave = () => {
        setTransform("perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)");
    };

    return (
        <div
            ref={ref}
            className={className}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transform, transition: "transform 0.1s ease-out" }}
        >
            {children}
        </div>
    );
};

export const DetailView = ({ car, moreCars = [] }: { car: any, moreCars?: any[] }) => {
    const router = useRouter();
    const [showDecalModal, setShowDecalModal] = useState(false);
    const [showPicker, setShowPicker] = useState(false);

    const renderDecalPreview = (type: string) => {
        const qrValue = `https://curbspec.com/cars/${car.id}`;
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 30);
        const dateStr = expiryDate.toLocaleDateString();

        switch (type) {
            case 'holo':
                return (
                    <div className="w-64 h-[400px] rounded-[6px] bg-gradient-to-br from-cyan-300 via-purple-300 to-yellow-200 p-6 flex flex-col items-center justify-between relative overflow-hidden shadow-xl border border-white/20">
                        <div className="absolute top-4 left-4 right-4 flex justify-between">
                            <div className="h-2 w-2 rounded-full bg-black/20"></div>
                            <div className="h-2 w-2 rounded-full bg-black/20"></div>
                        </div>
                        <div className="w-full text-[10px] font-black text-center text-black/50 tracking-[0.3em] mt-8">CURBSPEC OFFICIAL</div>
                        <div className="text-7xl font-black text-black my-auto opacity-20">CS</div>
                        <div className="text-black font-black text-lg tracking-widest text-center">{car.make}</div>
                        <div className="w-full border-t-2 border-dashed border-black/30 pt-6 mt-auto">
                            <div className="flex justify-between items-end">
                                <div className="text-black/60 text-[8px] font-mono leading-tight">
                                    ID: {car.id}<br />YEAR: {car.year}<br />EXP: {dateStr}
                                </div>
                                <div className="h-16 w-16 bg-transparent flex items-center justify-center p-1 rounded-lg bg-black/5">
                                    <div style={{ height: "auto", margin: "0 auto", maxWidth: 56, width: "100%" }}>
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
                                <div className="text-black/60 text-[8px] font-mono leading-tight text-right">
                                    SCAN<br />ME
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'tag':
                return (
                    <div className="w-24 h-[400px] rounded-full bg-black border-[4px] border-white flex flex-col items-center justify-between py-6 shadow-xl">
                        <div className="text-white"><Info size={24} /></div>
                        <div className="text-white text-2xl font-mono rotate-90 whitespace-nowrap tracking-[0.2em] flex-1 flex items-center justify-center">{car.model.substring(0, 4).toUpperCase()}</div>
                        <div className="flex flex-col items-center">
                            <div className="text-white text-[8px] uppercase tracking-widest text-center">Scan to<br />View</div>
                            <div className="text-white/50 text-[6px] font-mono mt-1">EXP: {dateStr}</div>
                        </div>
                        <div className="w-16 h-16 bg-white p-1 rounded-xl flex items-center justify-center mt-4">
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
                    <div className="w-64 h-32 rounded-full bg-black border-[3px] border-white flex items-center justify-between px-6 shadow-xl relative overflow-hidden">
                        <div className="text-xl font-black text-white tracking-widest uppercase italic text-right mr-2 flex-1 leading-none">{car.make}<br /><span className="text-[10px] tracking-normal font-normal text-zinc-400">{car.model}</span></div>
                        <div className="w-20 h-20 bg-white flex items-center justify-center rounded-2xl p-2 shrink-0">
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
                return (
                    <div className="w-64 h-64 bg-zinc-900 rounded-xl border border-zinc-800 flex items-center justify-center text-zinc-500 font-mono text-xs p-6 text-center">
                        No Preview Available
                    </div>
                );
        }
    };

    // ... existing code ...


    const [showGallery, setShowGallery] = useState(false);
    const [currentImg, setCurrentImg] = useState(0);
    const [showMenu, setShowMenu] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isNavOpen, setIsNavOpen] = useState(false); // For Main Site Menu
    const [insights, setInsights] = useState<string | null>(null);
    const [loadingInsights, setLoadingInsights] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const [progress, setProgress] = useState(0);
    const startTimeRef = useRef<number | null>(null);
    const rafRef = useRef<number | null>(null);
    const AUTOPLAY_DURATION = 5000;

    // Reset progress when slide changes
    useEffect(() => {
        setProgress(0);
        startTimeRef.current = null;
    }, [currentImg]);

    // Animation Loop
    useEffect(() => {
        const images = car.images || [];
        if (!isPlaying || images.length <= 1) {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            return;
        }

        const animate = (timestamp: number) => {
            if (!startTimeRef.current) startTimeRef.current = timestamp;
            const elapsed = timestamp - startTimeRef.current;
            const newProgress = Math.min((elapsed / AUTOPLAY_DURATION) * 100, 100);

            setProgress(newProgress);

            if (newProgress < 100) {
                rafRef.current = requestAnimationFrame(animate);
            } else {
                const images = car.images || [];
                setCurrentImg((prev) => (prev + 1) % images.length);
                startTimeRef.current = null;
            }
        };

        rafRef.current = requestAnimationFrame(animate);

        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [isPlaying, currentImg, car.images]);

    const currentMedia = (car.images && car.images[currentImg]) || { url: '', type: 'image' };

    const handleNext = (e: any) => {
        e.stopPropagation();
        const images = car.images || [];
        if (images.length > 0) {
            setCurrentImg((prev) => (prev + 1) % images.length);
        }
    };

    const handlePrev = (e: any) => {
        e.stopPropagation();
        const images = car.images || [];
        if (images.length > 0) {
            setCurrentImg((prev) => (prev - 1 + images.length) % images.length);
        }
    };

    const handleDelete = async () => {
        if (confirm("Are you sure you want to delete this listing?")) {
            await deleteCar(car.id);
            router.push('/');
            router.refresh();
        }
    };

    const handleEdit = () => {
        router.push(`/cars/${car.id}/edit`);
    };

    const handleShare = async () => {
        const shareData = {
            title: `${car.year} ${car.make} ${car.model}`,
            text: `Check out this ${car.year} ${car.make} ${car.model} on CurbSpec!`,
            url: window.location.href,
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                console.log('Error sharing:', err);
            }
        } else {
            navigator.clipboard.writeText(window.location.href)
                .then(() => alert('Listing URL copied to clipboard!'))
                .catch(() => alert('Share URL: ' + window.location.href));
        }
    };

    const getInsights = async () => {
        setLoadingInsights(true);
        try {
            const prompt = `You are an expert car enthusiast. Provide a concise, 3-bullet point "Enthusiast Insight" report for a ${car.year} ${car.make} ${car.model} ${car.trim}. 
      Focus on what makes it special (engine, handling, heritage) and one thing buyers should look out for. 
      Keep it very brief and punchy. No intro/outro text.`;

            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
            });

            if (!response.ok) throw new Error('API Error');
            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

            if (text) setInsights(text);
        } catch (error) {
            console.error("Insights Error:", error);
            setInsights("Could not retrieve insights at this time.");
        } finally {
            setLoadingInsights(false);
        }
    };

    useEffect(() => {
        if (currentMedia.type === 'video' && videoRef.current) {
            videoRef.current.defaultMuted = true;
            videoRef.current.muted = true;
            const playPromise = videoRef.current.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => { /**/ });
            }
        }
    }, [currentImg, currentMedia]);

    const [isOwnerMode, setIsOwnerMode] = useState(true); // Dev toggle for Owner/Public view

    const handleDecalClick = (e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        if (isOwnerMode) {
            setShowPicker(true);
        } else {
            setShowDecalModal(true);
        }
    };

    // ... existing handlers ...

    return (
        <div className="animate-in slide-in-from-right fade-in duration-300 pb-24 min-h-screen text-white" onClick={() => { setShowMenu(false); setIsProfileOpen(false); }}>
            {isNavOpen && <NavigationMenu onClose={() => setIsNavOpen(false)} />}
            {/* View Mode Toggle (Dev Only) */}
            <div className="fixed bottom-4 left-4 z-50 bg-zinc-900 border border-zinc-700 p-1 rounded-full flex items-center gap-1 shadow-2xl">
                <button
                    onClick={() => setIsOwnerMode(true)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${isOwnerMode ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'}`}
                >
                    Owner
                </button>
                <button
                    onClick={() => setIsOwnerMode(false)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${!isOwnerMode ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'}`}
                >
                    Public
                </button>
            </div>

            {showDecalModal && (
                <DecalModal type={car.activeDecal} onClose={() => setShowDecalModal(false)} />
            )}

            {showGallery && (
                <GalleryModal
                    images={car.images}
                    currentIndex={currentImg}
                    setIndex={setCurrentImg}
                    onClose={() => setShowGallery(false)}
                />
            )}

            <div className="relative z-10 bg-black shadow-2xl mb-[100vh]">
                {/* Site Header - Styled like Home Screen */}
                <div className="bg-white text-black p-6 md:p-8 lg:p-12 pb-12 md:pb-16 z-50 relative">
                    <div className="flex justify-between items-center mb-12">
                        <div>
                            <Link href="/">
                                <h1 className="text-2xl md:text-3xl font-black tracking-tighter cursor-pointer hover:opacity-70 transition-opacity">CSPEC_</h1>
                            </Link>
                        </div>

                        <div className="flex gap-6 items-center">
                            <div className="relative">
                                <button
                                    onClick={(e) => { e.stopPropagation(); setIsProfileOpen(!isProfileOpen); }}
                                    className="flex items-center gap-2 hover:opacity-70 transition-opacity"
                                >
                                    <User size={24} />
                                    <ChevronDown size={20} className={`transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {isProfileOpen && (
                                    <div
                                        onClick={(e) => e.stopPropagation()}
                                        className="absolute top-full right-0 mt-4 w-64 bg-black border border-zinc-800 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-200 flex flex-col gap-1"
                                    >
                                        <button onClick={() => router.push('/profile')} className="flex items-center gap-3 px-4 py-3 hover:bg-zinc-800 rounded-lg text-white transition-colors text-left w-full group">
                                            <User size={16} className="text-zinc-500 group-hover:text-white transition-colors" />
                                            <div>
                                                <div className="font-bold text-sm">My Profile</div>
                                                <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">View Account</div>
                                            </div>
                                        </button>

                                        <button onClick={() => router.push('/')} className="flex items-center gap-3 px-4 py-3 hover:bg-zinc-800 rounded-lg text-white transition-colors text-left w-full group">
                                            <CarIcon size={16} className="text-zinc-500 group-hover:text-white transition-colors" />
                                            <div>
                                                <div className="font-bold text-sm">My Garage</div>
                                                <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Manage Cars</div>
                                            </div>
                                        </button>

                                        <button className="flex items-center gap-3 px-4 py-3 hover:bg-zinc-800 rounded-lg text-white transition-colors text-left w-full group">
                                            <Settings size={16} className="text-zinc-500 group-hover:text-white transition-colors" />
                                            <div>
                                                <div className="font-bold text-sm">Settings</div>
                                                <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Preferences</div>
                                            </div>
                                        </button>

                                        <div className="h-px bg-zinc-800 my-1 mx-2"></div>

                                        <button onClick={() => { alert('Logged out successfully'); setIsProfileOpen(false); router.push('/'); }} className="flex items-center gap-3 px-4 py-3 hover:bg-red-950/30 rounded-lg text-red-500 hover:text-red-400 transition-colors text-left w-full group">
                                            <LogOut size={16} />
                                            <span className="font-bold text-sm">Log Out</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                            <button onClick={() => setIsNavOpen(true)} className="text-xl font-bold hover:opacity-70 transition-opacity tracking-tight">+ MENU</button>
                        </div>
                    </div>



                    <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-16">
                        <div className="w-full text-left md:w-auto mt-6 md:mt-0">
                            <button
                                onClick={() => router.push('/')}
                                className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-black transition-colors"
                            >
                                <ArrowLeft size={16} /> Back
                            </button>
                            <h2 className="text-[12vw] md:text-8xl lg:text-9xl font-black leading-[0.9] tracking-tighter mb-8 md:mb-12 uppercase">
                                {car.year} {car.make}<br />
                                <span className="text-black relative inline-block">
                                    {car.model}
                                    <span className="absolute -bottom-3 md:-bottom-5 left-0 w-[4ch] h-[6px] md:h-[10px] bg-zinc-200" />
                                </span>
                            </h2>
                            <p className="text-xl md:text-2xl font-black tracking-widest uppercase text-black">{car.trim}</p>
                        </div>

                        <div className="flex flex-col items-end gap-3 w-full md:w-auto">

                            {/* Decal Card */}
                            {car.activeDecal && car.activeDecal !== 'none' && (
                                <div
                                    onClick={handleDecalClick}
                                    className={`relative p-6 rounded-3xl flex gap-10 items-center shadow-2xl w-full md:w-[450px] md:h-[194px] justify-between border cursor-pointer transition-transform active:scale-95 hover:scale-[1.02] ${car.activeDecal === 'holo' ? 'bg-gradient-to-br from-cyan-300 via-purple-300 to-yellow-200 text-black border-white/50' :
                                        car.activeDecal === 'tag' ? 'bg-black text-white border-zinc-800' :
                                            car.activeDecal === 'pill-cyber' ? 'bg-zinc-900 text-cyan-400 border-cyan-500/50' :
                                                car.activeDecal === 'pill-retro' ? 'bg-[#e0e0e0] text-black border-zinc-400' :
                                                    'bg-black text-white border-zinc-800'
                                        }`}>

                                    <div className="flex flex-col justify-between h-full">
                                        <div>
                                            <p className="text-xs opacity-70 font-bold uppercase mb-0.5 tracking-wider">YOUR LISTING</p>
                                            <div className="flex items-center gap-2 opacity-90">
                                                <p className="text-base font-bold leading-tight">Scan to View</p>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); handleShare(); }}
                                                    className="p-1 hover:scale-110 transition-transform"
                                                    title="Share Listing"
                                                >
                                                    <Share2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                        <h3 className="text-3xl font-black uppercase leading-none mt-3 tracking-tighter">
                                            {car.year}<br />{car.make}
                                        </h3>
                                    </div>
                                    <div className="bg-white p-3 rounded-xl shrink-0">
                                        <QRCode
                                            size={90}
                                            style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                            value={`https://curbspec.com/cars/${car.id}`}
                                            viewBox={`0 0 256 256`}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="md:grid md:grid-cols-5 md:gap-8 md:p-8">
                    {/* Hero Image - Sticky & Full Height */}
                    <div className="w-screen -ml-4 -mt-4 mb-6 relative group md:col-span-3 md:w-full md:ml-0 md:mt-0 md:rounded-3xl md:overflow-hidden md:h-[calc(100vh-4rem)] md:sticky md:top-8">
                        <div
                            onClick={() => setShowGallery(true)}
                            className="aspect-[4/5] md:aspect-auto md:h-full w-full relative bg-zinc-900 overflow-hidden cursor-zoom-in"
                        >
                            {(car.images || []).length > 0 ? (
                                currentMedia.type === 'video' ? (
                                    <video
                                        ref={videoRef}
                                        src={currentMedia.url}
                                        className="w-full h-full object-cover transition-all duration-500 pointer-events-none"
                                        muted
                                        loop
                                        autoPlay
                                        playsInline
                                        controls={false}
                                        disablePictureInPicture
                                    />
                                ) : (
                                    <img src={currentMedia.url} className="w-full h-full object-cover transition-all duration-500" alt="Car" />
                                )
                            ) : (
                                <div className="flex items-center justify-center w-full h-full text-zinc-700"><CarIcon size={64} /></div>
                            )}

                            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/90 pointer-events-none" />

                            <div className="absolute bottom-0 left-0 right-0 p-6 z-30 pointer-events-none flex flex-col items-start gap-4">
                                {(car.images || []).length > 1 && (
                                    <div className="flex items-center gap-4 pointer-events-auto" onClick={(e) => e.stopPropagation()}>
                                        {/* Control Bar */}
                                        <div className="bg-zinc-900/90 backdrop-blur-md rounded-full p-1.5 px-3 flex items-center gap-2 h-10 border border-zinc-800">
                                            {(car.images || []).map((_: any, idx: number) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => setCurrentImg(idx)}
                                                    className={`h-1.5 rounded-full overflow-hidden transition-all duration-300 ${idx === currentImg ? 'w-8 bg-zinc-800' : 'w-1.5 bg-zinc-700 hover:bg-zinc-600'}`}
                                                >
                                                    {idx === currentImg && (
                                                        <div
                                                            className="h-full bg-white rounded-full"
                                                            style={{ width: `${progress}%` }}
                                                        />
                                                    )}
                                                </button>
                                            ))}
                                        </div>

                                        {/* Pause/Play Button */}
                                        <button
                                            onClick={() => setIsPlaying(!isPlaying)}
                                            className="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-900/90 backdrop-blur-md border border-zinc-800 text-white hover:bg-zinc-800 transition-colors"
                                        >
                                            {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                                        </button>
                                    </div>
                                )}
                            </div>

                            {(car.images || []).length > 1 && (
                                <>
                                    <button onClick={handlePrev} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-black/40 hover:bg-black/80 backdrop-blur-md rounded-full text-white/90 hover:text-white transition-all z-20 border border-white/10 hover:border-white/50 hover:scale-110 shadow-lg group">
                                        <ChevronRight size={28} className="rotate-180 group-hover:-translate-x-0.5 transition-transform" />
                                    </button>
                                    <button onClick={handleNext} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-black/40 hover:bg-black/80 backdrop-blur-md rounded-full text-white/90 hover:text-white transition-all z-20 border border-white/10 hover:border-white/50 hover:scale-110 shadow-lg group">
                                        <ChevronRight size={28} className="group-hover:translate-x-0.5 transition-transform" />
                                    </button>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Content Below - Scrolls Naturally */}
                    <div className="space-y-6 px-1 md:col-span-2 md:pr-4">

                        <div className="hidden md:block mb-8">
                            {!isOwnerMode ? (
                                <div className="flex justify-end mb-6">
                                    <Button className="shadow-lg" onClick={() => window.location.href = `mailto:${car.contactEmail}?subject=Inquiry about your ${car.year} ${car.make} ${car.model}`}>
                                        Contact Seller <MessageCircle size={20} />
                                    </Button>
                                </div>
                            ) : (
                                <div className="flex justify-end mb-6">
                                    <button
                                        onClick={handleEdit}
                                        className="w-auto bg-white text-black hover:bg-zinc-200 px-4 py-2 rounded-lg font-bold uppercase tracking-wider flex items-center justify-center gap-2 text-sm transition-colors shadow-lg"
                                    >
                                        <Edit2 size={16} /> Edit Listing
                                    </button>
                                </div>
                            )}
                        </div>

                        {car.activeDecal && car.activeDecal !== 'none' && (
                            <div
                                onClick={handleDecalClick}
                                className={`border border-white/10 p-5 rounded-2xl cursor-pointer transition-all duration-300 group relative overflow-hidden active:scale-95 mb-6 shadow-2xl hover:scale-[1.02] ${car.activeDecal === 'holo' ? 'bg-gradient-to-br from-cyan-300 via-purple-300 to-yellow-200 text-black' :
                                    car.activeDecal === 'tag' ? 'bg-black text-white border-zinc-800' :
                                        car.activeDecal === 'pill-cyber' ? 'bg-zinc-900 text-cyan-400 border-cyan-500/50' :
                                            car.activeDecal === 'pill-retro' ? 'bg-[#e0e0e0] text-black border-zinc-400' :
                                                'bg-black text-white'
                                    }`}
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 blur-[50px] rounded-full pointer-events-none -mr-16 -mt-16 transition-opacity opacity-50 group-hover:opacity-100" />
                                <div className="flex items-center justify-between relative z-10">
                                    <div className="flex items-center gap-5">
                                        <div className="transform scale-90 origin-left pointer-events-none drop-shadow-2xl">{DecalVisuals[car.activeDecal]}</div>
                                        <div>
                                            <p className="text-white font-black uppercase text-sm italic tracking-widest flex items-center gap-2 mb-1">
                                                {DecalNames[car.activeDecal]}
                                                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                                            </p>
                                            <p className="text-purple-100 text-[10px] font-black uppercase tracking-widest group-hover:text-white transition-colors">MANAGE AND ORDER DECALS</p>
                                        </div>
                                    </div>
                                    <div className="bg-black/20 p-2 rounded-lg border border-white/10 group-hover:border-white/30 transition-colors">
                                        <QrCode size={24} className="text-white/80 group-hover:text-white transition-colors" />
                                    </div>
                                </div>
                            </div>
                        )}



                        <div className="mb-10">
                            <h2 className="text-4xl font-black uppercase tracking-tighter leading-none text-white">{car.year} {car.make}</h2>
                            <h3 className="text-2xl font-black uppercase tracking-widest text-white">{car.model} {car.trim}</h3>
                        </div>

                        <div className="grid grid-cols-2 gap-y-12 gap-x-4">
                            <div className="flex flex-col gap-1">
                                <span className="text-3xl font-black italic text-white leading-none tracking-tight">${parseInt(car.price || '0').toLocaleString()}</span>
                                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide flex items-center gap-1"><DollarSign size={14} /> Asking Price</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-3xl font-black italic text-white leading-none tracking-tight">{car.mileage}</span>
                                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide flex items-center gap-1"><Gauge size={14} /> Total Mileage</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-3xl font-black italic text-white leading-none tracking-tight">{car.transmission?.split(' ')[0]}</span>
                                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide flex items-center gap-1"><Settings size={14} /> Transmission</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-3xl font-black italic text-white leading-none tracking-tight">{car.drivetrain}</span>
                                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide flex items-center gap-1"><CarIcon size={14} /> Drivetrain</span>
                            </div>
                        </div>

                        <div className="w-full h-px bg-zinc-800" />

                        <div className="bg-white/5 border border-white/20 rounded-xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-white font-bold text-lg flex items-center gap-2"><Sparkles size={20} /> Enthusiast Intel</h3>
                                {!insights && (
                                    <button onClick={getInsights} disabled={loadingInsights} className="text-xs bg-white text-black px-3 py-1.5 rounded-full font-bold uppercase tracking-wide hover:bg-zinc-200 transition-colors disabled:opacity-50">
                                        {loadingInsights ? 'Analyzing...' : 'Generate Report'}
                                    </button>
                                )}
                            </div>
                            {insights ? (
                                <div className="prose prose-invert prose-sm"><div className="text-zinc-300 whitespace-pre-line leading-relaxed font-medium">{insights}</div></div>
                            ) : (
                                <p className="text-zinc-500 text-xs italic">Tap "Generate Report" to see what our AI experts have to say about this {car.model}.</p>
                            )}
                        </div>

                        <div>
                            <h3 className="text-white font-bold text-lg mb-6">Vehicle DNA</h3>
                            <div className="space-y-4">
                                {car.url_carfax && (
                                    <a href={car.url_carfax} target="_blank" rel="noreferrer" className="flex items-center gap-4 group cursor-pointer">
                                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors"><ShieldCheck size={18} /></div>
                                        <div><p className="text-white font-bold group-hover:underline">View Report</p><p className="text-zinc-500 text-xs font-bold uppercase">Vehicle History</p></div>
                                    </a>
                                )}
                                <div className="flex items-center gap-4"><div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500"><Palette size={18} /></div><div><p className="text-white font-bold">{car.colorExt}</p><p className="text-zinc-500 text-xs font-bold uppercase">Exterior</p></div></div>
                                <div className="flex items-center gap-4"><div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500"><Palette size={18} /></div><div><p className="text-white font-bold">{car.colorInt}</p><p className="text-zinc-500 text-xs font-bold uppercase">Interior</p></div></div>
                                <div className="flex items-center gap-4"><div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500"><FileText size={18} /></div><div><p className="text-white font-bold font-mono tracking-wider">{car.vin}</p><p className="text-zinc-500 text-xs font-bold uppercase">VIN</p></div></div>
                                <div className="flex items-center gap-4"><div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500"><Info size={18} /></div><div><p className="text-white font-bold">{car.titleStatus}</p><p className="text-zinc-500 text-xs font-bold uppercase">Title Status</p></div></div>
                                <div className="flex items-center gap-4"><div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500"><MapPin size={18} /></div><div><p className="text-white font-bold">{car.location}</p><p className="text-zinc-500 text-xs font-bold uppercase">Location</p></div></div>
                            </div>
                        </div>



                        <div className="mt-16 pt-8 border-t border-zinc-800">
                            <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-4">Seller Notes</h3>
                            <p className="text-zinc-300 leading-relaxed font-medium text-lg">{car.details}</p>
                        </div>

                        {car.urls && (
                            <div className="space-y-3 pb-8">
                                <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-2">External Listings</h3>
                                {car.urls.split(',').map((url: string, i: number) => (
                                    url.trim() && (
                                        <a key={i} href={url.trim().startsWith('http') ? url.trim() : `https://${url.trim()}`} target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-zinc-800 rounded-[6px] hover:bg-zinc-700 transition-colors group">
                                            <span className="font-bold text-white truncate max-w-[80%]">{url.trim()}</span><ExternalLink size={18} className="text-white group-hover:translate-x-1 transition-transform" />
                                        </a>
                                    )
                                ))}
                            </div>
                        )}

                        {/* Decal Inventory Section - OWNER ONLY */}
                        {isOwnerMode && (
                            <div className="bg-zinc-900/50 p-6 rounded-[6px] border border-zinc-800 space-y-6">
                                <div className="flex items-center gap-3">
                                    <div className="bg-white p-2 rounded-[6px] text-black">
                                        <QrCode size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold uppercase tracking-wider text-white leading-none">
                                            Decals
                                        </h3>
                                    </div>
                                </div>

                                {car.ownedDecals && car.ownedDecals.length > 0 ? (
                                    <div className="space-y-3">
                                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Your Inventory</p>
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
                                                            onClick={async () => {
                                                                const updatedCar = { ...car, activeDecal: decal.design };
                                                                await updateCar(car.id, updatedCar);
                                                                router.refresh();
                                                            }}
                                                            className="text-zinc-500 hover:text-white flex items-center gap-1 text-[10px] uppercase font-bold"
                                                        >
                                                            <EyeOff size={12} /> Set Live
                                                        </button>
                                                    )}
                                                    <PackageCheck className="text-zinc-700" size={24} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="bg-zinc-900/50 p-4 rounded text-center border-2 border-dashed border-zinc-800"><p className="text-zinc-500 text-sm">No decals ordered yet.</p></div>
                                )}

                                <Button onClick={() => router.push(`/cars/${car.id}/decals`)} variant="outline" className="w-full">
                                    Manage & Order Decals
                                </Button>
                            </div>
                        )}



                        {!isOwnerMode && (
                            <div className="pb-8">
                                <Button className="w-full shadow-2xl" onClick={() => window.location.href = `mailto:${car.contactEmail}?subject=Inquiry about your ${car.year} ${car.make} ${car.model}`}>
                                    Contact Seller <MessageCircle size={20} />
                                </Button>
                            </div>
                        )}
                    </div>
                </div>

                {/* More from Seller Section */}
                {!isOwnerMode && moreCars && moreCars.length > 0 && (
                    <div className="p-6 md:p-8 lg:p-12 border-t border-zinc-800">
                        <div className="flex justify-between items-end mb-8">
                            <h3 className="text-3xl font-black italic tracking-tighter uppercase text-white leading-none">More from this Seller</h3>
                            <Link href="/" className="text-[#9747FF] font-bold uppercase text-sm tracking-wider hover:text-white transition-colors flex items-center gap-1">
                                View All <ChevronRight size={16} />
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                            {moreCars.map((otherCar: any) => (
                                <div
                                    key={otherCar.id}
                                    className="w-full aspect-[4/3] md:aspect-[4/3] relative group overflow-hidden bg-zinc-900 shadow-xl rounded-lg border border-zinc-800"
                                >
                                    <Link href={`/cars/${otherCar.id}`} className="absolute inset-0 z-20">
                                        <span className="sr-only">View {otherCar.year} {otherCar.make}</span>
                                    </Link>

                                    {otherCar.images && otherCar.images.length > 0 ? (
                                        otherCar.images[0].type === 'video' ? (
                                            <video
                                                src={otherCar.images[0].url}
                                                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 pointer-events-none"
                                                muted loop playsInline autoPlay
                                            />
                                        ) : (
                                            <img src={otherCar.images[0].url} alt={otherCar.model} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                                        )
                                    ) : (
                                        <div className="w-full h-full bg-zinc-800 flex items-center justify-center">
                                            <CarIcon size={64} className="text-zinc-700" />
                                        </div>
                                    )}

                                    <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none" />

                                    <div className="absolute bottom-0 left-0 right-0 p-6 z-10 pointer-events-none">
                                        <h3 className="text-2xl font-black uppercase italic tracking-tighter text-white leading-[0.85] mb-1">
                                            {otherCar.year} {otherCar.make}
                                        </h3>
                                        <p className="text-lg font-normal text-white uppercase tracking-tight mb-4 opacity-80">
                                            {otherCar.model} {otherCar.trim}
                                        </p>

                                        <div className="flex items-center justify-between border-t border-white/20 pt-3 text-[10px] font-bold text-zinc-300 uppercase tracking-wider">
                                            <div className="flex gap-3">
                                                <span className="flex items-center gap-1"><Gauge size={12} className="text-white" /> {otherCar.mileage}</span>
                                                <span className="flex items-center gap-1"><Settings size={12} className="text-white" /> {otherCar.transmission?.split(' ')[0] || 'AUTO'}</span>
                                            </div>
                                            <div className="flex items-center gap-1 text-white group-hover:translate-x-1 transition-transform">
                                                VIEW <ChevronRight size={12} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
            {showPicker && (
                <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowPicker(false)}></div>
                    <div className="relative bg-zinc-900 border border-zinc-800 w-full max-w-4xl rounded-2xl p-6 shadow-2xl animate-in slide-in-from-bottom-10 fade-in duration-300">
                        <div className="mb-6 flex items-start justify-between">
                            <div>
                                <h3 className="text-xl font-bold uppercase italic tracking-tighter text-white mb-2">Select Public Graphic</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed max-w-lg">
                                    Customize how your car is shared and scanned by selecting a public graphic below.
                                </p>
                            </div>
                            <button onClick={() => setShowPicker(false)} className="bg-zinc-800 p-2 rounded-full hover:bg-zinc-700 transition">
                                <ChevronDown size={20} className="text-white" />
                            </button>
                        </div>

                        <div className="flex gap-8 overflow-x-auto pb-12 pt-8 px-4 snap-x mask-linear-fade">
                            {car.ownedDecals && car.ownedDecals.length > 0 ? (
                                (car.ownedDecals || [])
                                    .filter((decal: any, index: number, self: any[]) =>
                                        index === self.findIndex((t) => t.design === decal.design)
                                    )
                                    .map((decal: any, i: number) => (
                                        <button
                                            key={i}
                                            onClick={async () => {
                                                await updateCar(car.id, { activeDecal: decal.design });
                                                router.refresh();
                                                // No longer closing on select
                                            }}
                                            className="shrink-0 snap-center relative group flex flex-col items-center outline-none"
                                        >
                                            <TiltCard className={`relative h-[300px] w-[220px] flex items-center justify-center shrink-0 transition-all duration-500 ease-out ${car.activeDecal === decal.design ? 'opacity-100 scale-100 z-10' : 'opacity-50 scale-95 group-hover:opacity-100 group-hover:scale-95'
                                                }`}>
                                                {car.activeDecal === decal.design && (
                                                    <div className="absolute top-4 right-4 bg-white text-black text-[10px] font-black px-3 py-1 rounded-full uppercase shadow-lg z-20 animate-in fade-in zoom-in duration-300 flex items-center gap-1">
                                                        Active
                                                    </div>
                                                )}
                                                <div className="transform scale-75 origin-center pointer-events-none">
                                                    {renderDecalPreview(decal.design)}
                                                </div>
                                            </TiltCard>

                                            <div className="text-center z-10 w-full mt-6">
                                                <div className={`font-bold uppercase tracking-wider text-sm transition-colors ${car.activeDecal === decal.design ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'}`}>{DecalNames[decal.design]}</div>
                                            </div>
                                        </button>
                                    ))
                            ) : (
                                <div className="w-full text-center py-8 text-zinc-500">
                                    <p>No decals owned.</p>
                                    <Button onClick={() => { setShowPicker(false); router.push(`/cars/${car.id}/decals`) }} className="mt-4" variant="outline">Order Decals</Button>
                                </div>
                            )}
                        </div>

                        <div className="mt-4 flex justify-end border-t border-white/10 pt-6">
                            <Button onClick={() => setShowPicker(false)} className="px-8 font-bold">
                                Done
                            </Button>
                        </div>
                    </div>
                </div>
            )}
            <GlobalFooter onMenuClick={() => setIsNavOpen(true)} />
        </div>
    );
};
