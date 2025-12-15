'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
    ArrowLeft, Share2, MoreHorizontal, Edit2, Trash2, ChevronRight, DollarSign, Gauge, Settings,
    Car as CarIcon, Sparkles, ShieldCheck, Palette, FileText, Info, MapPin, ExternalLink, MessageCircle, QrCode,
    Eye, EyeOff, PackageCheck, User
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DecalVisuals, DecalNames } from '@/components/decal/DecalVisuals';
import { DecalModal } from '@/components/decal/DecalModal';
import { GalleryModal } from '@/components/gallery/GalleryModal';
import { deleteCar, updateCar } from '@/lib/api';
import QRCode from 'react-qr-code';

const apiKey = "";

export const DetailView = ({ car }: { car: any }) => {
    const router = useRouter();
    const [showDecalModal, setShowDecalModal] = useState(false);
    const [showGallery, setShowGallery] = useState(false);
    const [currentImg, setCurrentImg] = useState(0);
    const [showMenu, setShowMenu] = useState(false);
    const [insights, setInsights] = useState<string | null>(null);
    const [loadingInsights, setLoadingInsights] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const currentMedia = car.images[currentImg] || { url: '', type: 'image' };

    const handleNext = (e: any) => {
        e.stopPropagation();
        if (car.images.length > 0) {
            setCurrentImg((prev) => (prev + 1) % car.images.length);
        }
    };

    const handlePrev = (e: any) => {
        e.stopPropagation();
        if (car.images.length > 0) {
            setCurrentImg((prev) => (prev - 1 + car.images.length) % car.images.length);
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

    // ... existing handlers ...

    return (
        <div className="animate-in slide-in-from-right fade-in duration-300 pb-24 min-h-screen bg-black text-white" onClick={() => setShowMenu(false)}>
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

            {/* Site Header - Styled like Home Screen */}
            <div className="bg-white text-black p-6 md:p-8 lg:p-12 pb-12 md:pb-16 z-50 relative">
                <div className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-black tracking-tighter">CSPEC_</h1>
                    </div>

                    <div className="flex gap-4 items-center">
                        <button
                            onClick={handleShare}
                            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-100 transition-colors"
                        >
                            <Share2 size={20} />
                        </button>

                        {isOwnerMode && (
                            <div className="relative">
                                <button
                                    onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
                                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-100 transition-colors"
                                >
                                    <MoreHorizontal size={24} />
                                </button>

                                {showMenu && (
                                    <div className="absolute top-12 right-0 w-48 bg-white border border-zinc-200 rounded-xl shadow-xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
                                        <button onClick={handleEdit} className="w-full flex items-center gap-3 px-4 py-3 text-black hover:bg-zinc-50 transition-colors">
                                            <Edit2 size={16} /> Edit Listing
                                        </button>
                                        <div className="h-px bg-zinc-100" />
                                        <button onClick={handleDelete} className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-zinc-50 transition-colors">
                                            <Trash2 size={16} /> Delete
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        <button onClick={() => router.push('/profile')} className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-zinc-800 transition-colors">
                            <User size={20} />
                        </button>
                    </div>
                </div>

                {/* Back Button - Absolute on Desktop to prevent layout shift */}
                <div className="mb-6 md:absolute md:top-[88px] md:left-8 lg:left-12 md:mb-0">
                    <button
                        onClick={() => router.push('/')}
                        className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-black transition-colors"
                    >
                        <ArrowLeft size={16} /> Back
                    </button>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-16">
                    <div className="w-full text-left md:w-auto mt-6 md:mt-0">
                        <h2 className="text-[12vw] md:text-8xl lg:text-9xl font-black leading-[0.9] tracking-tighter mb-8 md:mb-12 uppercase">
                            {car.year} {car.make}<br />
                            <span className="text-zinc-600 relative inline-block">
                                {car.model}
                                <span className="absolute -bottom-3 md:-bottom-5 left-0 w-[4ch] h-[6px] md:h-[10px] bg-zinc-200" />
                            </span>
                        </h2>
                        <p className="text-xl md:text-2xl font-black tracking-widest uppercase text-zinc-400">{car.trim}</p>
                    </div>

                    {car.activeDecal && car.activeDecal !== 'none' && (
                        <div className={`p-6 rounded-3xl flex gap-10 items-center shadow-2xl w-full md:w-[450px] md:h-[194px] justify-between border ${car.activeDecal === 'holo' ? 'bg-gradient-to-br from-cyan-300 via-purple-300 to-yellow-200 text-black border-white/50' :
                            car.activeDecal === 'tag' ? 'bg-black text-white border-zinc-800' :
                                car.activeDecal === 'pill-cyber' ? 'bg-zinc-900 text-cyan-400 border-cyan-500/50' :
                                    car.activeDecal === 'pill-retro' ? 'bg-[#e0e0e0] text-black border-zinc-400' :
                                        'bg-black text-white border-zinc-800'
                            }`}>
                            <div className="flex flex-col justify-between h-full">
                                <div>
                                    <p className="text-xs opacity-70 font-bold uppercase mb-0.5 tracking-wider">YOUR LISTING</p>
                                    <p className="text-base font-bold leading-tight opacity-90">Scan to View</p>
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

            <div className="md:grid md:grid-cols-5 md:gap-8 md:p-8">
                {/* Hero Image - Sticky & Full Height */}
                <div className="w-screen -ml-4 -mt-4 mb-6 relative group md:col-span-3 md:w-full md:ml-0 md:mt-0 md:rounded-3xl md:overflow-hidden md:h-[calc(100vh-4rem)] md:sticky md:top-8">
                    <div
                        onClick={() => setShowGallery(true)}
                        className="aspect-[4/5] md:aspect-auto md:h-full w-full relative bg-zinc-900 overflow-hidden cursor-zoom-in"
                    >
                        {car.images.length > 0 ? (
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
                            {car.images.length > 1 && (
                                <div className="flex gap-1.5 pointer-events-auto">
                                    {car.images.map((_: any, idx: number) => (
                                        <div
                                            key={idx}
                                            className={`h-1 rounded-full transition-all duration-300 shadow-sm ${idx === currentImg ? 'w-6 bg-white' : 'w-1.5 bg-white/40'
                                                }`}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        {car.images.length > 1 && (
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
                        {!isOwnerMode && (
                            <div className="flex justify-end mb-6">
                                <Button className="shadow-lg" onClick={() => window.location.href = `mailto:${car.contactEmail}?subject=Inquiry about your ${car.year} ${car.make} ${car.model}`}>
                                    Contact Seller <MessageCircle size={20} />
                                </Button>
                            </div>
                        )}
                    </div>

                    {car.activeDecal && car.activeDecal !== 'none' && (
                        <div onClick={() => setShowDecalModal(true)} className="bg-[#9747FF] border border-white/10 p-5 rounded-2xl cursor-pointer hover:bg-[#853ce6] transition-all duration-300 group relative overflow-hidden active:scale-95 mb-6 shadow-[0_0_30px_rgba(151,71,255,0.3)] hover:shadow-[0_0_40px_rgba(151,71,255,0.6)]">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 blur-[50px] rounded-full pointer-events-none -mr-16 -mt-16 transition-opacity opacity-50 group-hover:opacity-100" />
                            <div className="flex items-center justify-between relative z-10">
                                <div className="flex items-center gap-5">
                                    <div className="transform scale-90 origin-left pointer-events-none drop-shadow-2xl">{DecalVisuals[car.activeDecal]}</div>
                                    <div>
                                        <p className="text-white font-black uppercase text-sm italic tracking-widest flex items-center gap-2 mb-1">
                                            {DecalNames[car.activeDecal]}
                                            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                                        </p>
                                        <p className="text-purple-100 text-xs font-bold uppercase tracking-wide group-hover:text-white transition-colors">Tap to Scan QR Code</p>
                                    </div>
                                </div>
                                <div className="bg-black/20 p-2 rounded-lg border border-white/10 group-hover:border-white/30 transition-colors">
                                    <QrCode size={24} className="text-white/80 group-hover:text-white transition-colors" />
                                </div>
                            </div>
                        </div>
                    )}



                    <div className="grid grid-cols-2 gap-y-12 gap-x-4">
                        <div className="flex flex-col gap-1">
                            <DollarSign size={20} className="text-white mb-2" />
                            <span className="text-3xl font-black italic text-white leading-none tracking-tight">${parseInt(car.price || '0').toLocaleString()}</span>
                            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Asking Price</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <Gauge size={20} className="text-white mb-2" />
                            <span className="text-3xl font-black italic text-white leading-none tracking-tight">{car.mileage}</span>
                            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Total Mileage</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <Settings size={20} className="text-white mb-2" />
                            <span className="text-3xl font-black italic text-white leading-none tracking-tight">{car.transmission?.split(' ')[0]}</span>
                            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Transmission</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <CarIcon size={20} className="text-white mb-2" />
                            <span className="text-3xl font-black italic text-white leading-none tracking-tight">{car.drivetrain}</span>
                            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Drivetrain</span>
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



                    <div><h3 className="text-white font-bold uppercase tracking-widest text-sm mb-3">Seller Notes</h3><p className="text-zinc-300 leading-relaxed font-medium text-lg">{car.details}</p></div>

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
                                                    <p className="text-xs text-zinc-500">Qty: {decal.quantity} • Ordered</p>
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

                            <Button onClick={() => router.push(`/cars/${car.id}/edit`)} variant="outline" className="w-full">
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
        </div>
    );
};
