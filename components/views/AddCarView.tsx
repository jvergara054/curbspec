'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
    ArrowLeft, Camera, Video, ImageIcon, Star, X, Settings, Car as CarIcon,
    Info, Gauge, DollarSign, MapPin, Mail, ExternalLink, Sparkles, QrCode,
    Eye, EyeOff, PackageCheck, Minus, Plus, Truck, CreditCard, ChevronRight, CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { InputGroup } from '@/components/ui/InputGroup';
import { StyledInput } from '@/components/ui/StyledInput';
import { StyledSelect } from '@/components/ui/StyledSelect';
import { DecalVisuals, DecalNames } from '@/components/decal/DecalVisuals';
import { DecalOption } from '@/components/decal/DecalOption';
import { createCar, updateCar } from '@/lib/api';

const apiKey = "";

export const AddCarView = ({ initialData }: { initialData?: any }) => {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [showOrderForm, setShowOrderForm] = useState(false);
    const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);

    // Form State
    // Parse URLs if editing
    const parsedUrls = initialData?.urls ? {
        url_edmunds: initialData.urls.split(',').find((u: string) => u.includes('edmunds.com'))?.trim() || '',
        url_carscom: initialData.urls.split(',').find((u: string) => u.includes('cars.com'))?.trim() || '',
        url_autotrader: initialData.urls.split(',').find((u: string) => u.includes('autotrader.com'))?.trim() || '',
        url_cargurus: initialData.urls.split(',').find((u: string) => u.includes('cargurus.com'))?.trim() || '',
        url_other: initialData.urls.split(',').find((u: string) => !u.includes('edmunds.com') && !u.includes('cars.com') && !u.includes('autotrader.com') && !u.includes('cargurus.com'))?.trim() || '',
    } : {};

    // Form State
    const initialFormState = {
        year: '', make: '', model: '', trim: '',
        colorInt: '', colorExt: '',
        drivetrain: 'RWD',
        transmission: 'Automatic',
        vin: '',
        titleStatus: 'Clean',
        location: '',
        mileage: '',
        price: '',
        details: '',
        contactEmail: '',
        url_carfax: '',
        url_edmunds: '',
        url_carscom: '',
        url_autotrader: '',
        url_cargurus: '',
        url_other: '',
        images: [],
        activeDecal: 'none',
        ownedDecals: [],
        orderDecalDesign: 'holo',
        orderDecalQuantity: 1,
        shippingName: '', shippingStreet: '', shippingCity: '', shippingState: '', shippingZip: '',
        paymentCard: '', paymentExp: '', paymentCvc: '',
        ...initialData,
        ...parsedUrls
    };

    const [formData, setFormData] = useState(initialFormState);

    const isEditing = !!initialData?.id;
    const hasOrder = formData.orderDecalDesign && formData.orderDecalDesign !== 'none';
    const decalPrice = 12;

    const handleInputChange = (e: any) => {
        const { name, value } = e.target;
        setFormData((prev: any) => ({ ...prev, [name]: value }));
    };

    const handleMediaUpload = (e: any) => {
        if (e.target.files) {
            const filesArray = Array.from(e.target.files);

            const fileReaders = filesArray.map((file: any) => {
                return new Promise((resolve) => {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        resolve({
                            url: e.target?.result as string,
                            type: file.type.startsWith('video/') ? 'video' : 'image'
                        });
                    };
                    reader.readAsDataURL(file);
                });
            });

            Promise.all(fileReaders).then((newMedia: any) => {
                setFormData((prev: any) => ({ ...prev, images: [...prev.images, ...newMedia] }));
            });
        }
    };

    const removeMedia = (index: number) => {
        setFormData((prev: any) => ({
            ...prev,
            images: prev.images.filter((_: any, i: number) => i !== index)
        }));
    };

    const setCoverMedia = (index: number) => {
        setFormData((prev: any) => {
            const newImages = [...prev.images];
            const [selected] = newImages.splice(index, 1);
            newImages.unshift(selected);
            return { ...prev, images: newImages };
        });
    };

    const goNext = () => {
        setStep(2);
        window.scrollTo(0, 0);
    };

    const goBack = () => {
        if (step === 2 && !isEditing) {
            setStep(1);
        } else {
            router.back();
        }
    };

    const handleOrderQuantityChange = (change: number) => {
        const newQty = Math.max(1, (formData.orderDecalQuantity || 1) + change);
        setFormData((prev: any) => ({ ...prev, orderDecalQuantity: newQty }));
    };

    const handleCancelOrder = () => {
        setShowOrderForm(false);
        setFormData((prev: any) => ({
            ...prev,
            orderDecalDesign: 'none',
            orderDecalQuantity: 1,
        }));
    };

    const generateDescription = async () => {
        if (!formData.make || !formData.model || !formData.year) {
            alert("Please fill in Year, Make, and Model first.");
            return;
        }

        setIsGeneratingDesc(true);
        try {
            const prompt = `Write a compelling and professional sales description (under 150 words) for a car with these specs: 
      Vehicle: ${formData.year} ${formData.make} ${formData.model} ${formData.trim || ''}
      Color: ${formData.colorExt} exterior, ${formData.colorInt} interior
      Transmission: ${formData.transmission}
      Drivetrain: ${formData.drivetrain}
      Mileage: ${formData.mileage}
      Title Status: ${formData.titleStatus}
      
      Make it sound exciting for enthusiasts but honest. Highlight the rarity or key features if implied by the specs. Use a clean, modern tone.`;

            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
            });

            if (!response.ok) throw new Error('API Error');

            const data = await response.json();
            const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

            if (generatedText) {
                setFormData((prev: any) => ({ ...prev, details: generatedText }));
            }
        } catch (error) {
            console.error("Gemini Error:", error);
            alert("Could not generate description. Please try again or write manually.");
        } finally {
            setIsGeneratingDesc(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Combine URLs logic is in UI but in form state they are separate.
        const urlList = [
            formData.url_edmunds,
            formData.url_carscom,
            formData.url_autotrader,
            formData.url_cargurus,
            formData.url_other
        ].filter(u => u && u.trim() !== '').join(',');

        let updatedOwnedDecals = [...(formData.ownedDecals || [])];
        let updatedActiveDecal = formData.activeDecal;

        const hasNewOrder = formData.orderDecalDesign && formData.orderDecalDesign !== 'none';

        if (!isEditing && hasNewOrder) {
            updatedActiveDecal = formData.orderDecalDesign;
            updatedOwnedDecals.push({
                design: formData.orderDecalDesign,
                quantity: formData.orderDecalQuantity
            });
        }
        else if (isEditing && hasNewOrder) {
            updatedOwnedDecals.push({
                design: formData.orderDecalDesign,
                quantity: formData.orderDecalQuantity
            });
            if (updatedActiveDecal === 'none') {
                updatedActiveDecal = formData.orderDecalDesign;
            }
        }

        const finalCarData = {
            ...formData,
            urls: urlList,
            ownedDecals: updatedOwnedDecals,
            activeDecal: updatedActiveDecal
        };

        try {
            if (isEditing) {
                await updateCar(initialData.id, finalCarData);
            } else {
                await createCar(finalCarData);
            }
            router.push('/');
            router.refresh();
        } catch (err) {
            console.error(err);
            alert('Failed to save listing');
        }
    };

    const showCheckout = (!isEditing && step === 2 && hasOrder) || (isEditing && showOrderForm && hasOrder);
    const totalPrice = decalPrice * (formData.orderDecalQuantity || 1);

    return (
        <div className="animate-in slide-in-from-bottom-10 fade-in duration-300 md:max-w-4xl md:mx-auto pt-8 pb-32">
            <div className="flex items-center gap-4 mb-8">
                <button onClick={goBack} className="p-2 bg-zinc-800 rounded-full hover:bg-zinc-700" type="button">
                    <ArrowLeft size={24} className="text-white" />
                </button>
                <h2 className="text-3xl font-black italic tracking-tighter uppercase text-white">
                    {isEditing ? (
                        <>Edit <span className="text-white">Listing</span></>
                    ) : (
                        step === 1 ? <>New <span className="text-white">Listing</span></> : <>Secure <span className="text-white">Checkout</span></>
                    )}
                </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-12 pb-32">
                {/* Step 1 Visuals */}
                {(step === 1 || isEditing) && (
                    <div className="animate-in fade-in slide-in-from-right-8 duration-300 space-y-12 md:grid md:grid-cols-2 md:gap-12 md:space-y-0">
                        <div className="space-y-12">
                            <section>
                                <div className="flex justify-between items-end mb-4">
                                    <h3 className="text-xl font-bold uppercase tracking-wider text-white">Visuals</h3>
                                    <span className="text-xs font-bold text-white uppercase">{formData.images.length} Media</span>
                                </div>
                                <div className="grid grid-cols-3 gap-4 mb-4">
                                    {formData.images.map((item: any, idx: number) => (
                                        <div key={idx} className="relative aspect-square rounded-[6px] overflow-hidden group bg-zinc-800">
                                            {item.type === 'video' ? (
                                                <video src={item.url} className="w-full h-full object-cover opacity-80" muted loop autoPlay playsInline controls={false} />
                                            ) : (
                                                <img src={item.url} alt="preview" className="w-full h-full object-cover" />
                                            )}
                                            <div className="absolute top-1 left-1 bg-black/50 p-1 rounded-full backdrop-blur-sm">
                                                {item.type === 'video' ? <Video size={12} className="text-white" /> : <ImageIcon size={12} className="text-white" />}
                                            </div>
                                            {idx === 0 ? <div className="absolute bottom-0 left-0 right-0 bg-white text-black text-[10px] font-black uppercase text-center py-1">Cover</div> : (
                                                <button type="button" onClick={() => setCoverMedia(idx)} className="absolute bottom-1 left-1 bg-black/60 p-1.5 rounded-full backdrop-blur-sm text-white hover:bg-white hover:text-black"><Star size={14} /></button>
                                            )}
                                            <button type="button" onClick={() => removeMedia(idx)} className="absolute top-1 right-1 p-1.5 bg-black/60 text-white rounded-full hover:bg-red-500"><X size={14} /></button>
                                        </div>
                                    ))}
                                    <label className="aspect-square rounded-[6px] bg-zinc-900 border-2 border-dashed border-zinc-700 hover:border-white hover:bg-zinc-800 flex flex-col items-center justify-center cursor-pointer transition-all group">
                                        <Camera size={32} className="text-zinc-600 group-hover:text-white mb-2" />
                                        <span className="text-xs font-bold uppercase text-zinc-600 group-hover:text-white text-center px-2">Add Photo/Video</span>
                                        <input type="file" multiple accept="image/*,video/*" onChange={handleMediaUpload} className="hidden" />
                                    </label>
                                </div>
                            </section>

                            <section>
                                <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-6 border-b border-zinc-800 pb-2">Specs</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <InputGroup label="Year">
                                        <StyledInput name="year" type="number" placeholder="2024" value={formData.year} onChange={handleInputChange} required />
                                    </InputGroup>
                                    <InputGroup label="Make">
                                        <StyledInput name="make" placeholder="Porsche" value={formData.make} onChange={handleInputChange} required />
                                    </InputGroup>
                                </div>
                                <InputGroup label="Model">
                                    <StyledInput name="model" placeholder="911" value={formData.model} onChange={handleInputChange} required />
                                </InputGroup>
                                <InputGroup label="Trim">
                                    <StyledInput name="trim" placeholder="GT3 RS" value={formData.trim} onChange={handleInputChange} />
                                </InputGroup>
                                <div className="grid grid-cols-2 gap-4">
                                    <InputGroup label="Ext. Color">
                                        <StyledInput name="colorExt" placeholder="Code/Name" value={formData.colorExt} onChange={handleInputChange} />
                                    </InputGroup>
                                    <InputGroup label="Int. Color">
                                        <StyledInput name="colorInt" placeholder="Code/Name" value={formData.colorInt} onChange={handleInputChange} />
                                    </InputGroup>
                                </div>
                            </section>
                        </div>

                        <div className="space-y-12">
                            {/* Tech Section */}
                            <section>
                                <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-6 border-b border-zinc-800 pb-2">Engineering</h3>
                                <InputGroup label="Transmission" icon={Settings}>
                                    <StyledSelect
                                        name="transmission"
                                        value={formData.transmission}
                                        onChange={handleInputChange}
                                        options={["Automatic", "Dual-clutch", "Sequential", "5-speed manual", "6-speed manual", "7-speed manual", "Other"]}
                                    />
                                </InputGroup>
                                <InputGroup label="Drivetrain" icon={CarIcon}>
                                    <div className="flex gap-2">
                                        {['FWD', 'RWD', 'AWD'].map(dt => (
                                            <button key={dt} type="button" onClick={() => setFormData((prev: any) => ({ ...prev, drivetrain: dt }))} className={`flex-1 py-3 font-bold rounded-[6px] transition-all ${formData.drivetrain === dt ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.3)]' : 'bg-zinc-900 text-zinc-500 hover:text-white'}`}>{dt}</button>
                                        ))}
                                    </div>
                                </InputGroup>
                                <InputGroup label="VIN" icon={Info}>
                                    <StyledInput name="vin" placeholder="XXXXXXXXXXXXXXXXX" value={formData.vin} onChange={handleInputChange} />
                                </InputGroup>
                                <InputGroup label="Title Status">
                                    <StyledSelect
                                        name="titleStatus"
                                        value={formData.titleStatus}
                                        onChange={handleInputChange}
                                        options={["Clean", "Rebuilt", "Salvage", "Other"]}
                                    />
                                </InputGroup>
                            </section>

                            {/* Market Details */}
                            <section>
                                <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-6 border-b border-zinc-800 pb-2">Market</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <InputGroup label="Mileage" icon={Gauge}>
                                        <StyledInput name="mileage" type="text" placeholder="0" value={formData.mileage} onChange={handleInputChange} required />
                                    </InputGroup>
                                    <InputGroup label="Price" icon={DollarSign}>
                                        <StyledInput name="price" type="number" placeholder="0" value={formData.price} onChange={handleInputChange} required />
                                    </InputGroup>
                                </div>

                                <InputGroup label="Location" icon={MapPin}>
                                    <StyledInput name="location" placeholder="City, State" value={formData.location} onChange={handleInputChange} required />
                                </InputGroup>

                                <InputGroup label="Contact Email" icon={Mail}>
                                    <StyledInput name="contactEmail" type="email" placeholder="you@email.com" value={formData.contactEmail || ''} onChange={handleInputChange} required />
                                </InputGroup>
                                <InputGroup
                                    label="Description"
                                    action={
                                        <button
                                            type="button"
                                            onClick={generateDescription}
                                            disabled={isGeneratingDesc}
                                            className="flex items-center gap-1 text-[10px] uppercase font-bold text-white hover:text-zinc-300 transition-colors disabled:opacity-50"
                                        >
                                            {isGeneratingDesc ? <span className="animate-pulse">Writing...</span> : <><Sparkles size={12} /> Auto-Write with AI</>}
                                        </button>
                                    }
                                >
                                    <textarea
                                        name="details"
                                        className="w-full bg-zinc-900 border-2 border-zinc-800 rounded-[6px] text-white text-base p-4 focus:outline-none focus:border-white transition-colors placeholder-zinc-600 min-h-[120px]"
                                        placeholder="Tell us about the car..."
                                        value={formData.details}
                                        onChange={handleInputChange}
                                    />
                                </InputGroup>

                                <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-6 border-b border-zinc-800 pb-2 mt-8">External Links</h3>
                                <InputGroup label="Carfax Report URL" icon={ExternalLink}>
                                    <StyledInput name="url_carfax" placeholder="https://www.carfax.com/..." value={formData.url_carfax || ''} onChange={handleInputChange} />
                                </InputGroup>
                                <div className="space-y-4 pt-2">
                                    <InputGroup label="Edmunds Listing"> <StyledInput name="url_edmunds" placeholder="https://www.edmunds.com/..." value={formData.url_edmunds || ''} onChange={handleInputChange} /> </InputGroup>
                                    <InputGroup label="Cars.com Listing"> <StyledInput name="url_carscom" placeholder="https://www.cars.com/..." value={formData.url_carscom || ''} onChange={handleInputChange} /> </InputGroup>
                                    <InputGroup label="Autotrader Listing"> <StyledInput name="url_autotrader" placeholder="https://www.autotrader.com/..." value={formData.url_autotrader || ''} onChange={handleInputChange} /> </InputGroup>
                                    <InputGroup label="CarGurus Listing"> <StyledInput name="url_cargurus" placeholder="https://www.cargurus.com/..." value={formData.url_cargurus || ''} onChange={handleInputChange} /> </InputGroup>
                                    <InputGroup label="Other Link"> <StyledInput name="url_other" placeholder="https://..." value={formData.url_other || ''} onChange={handleInputChange} /> </InputGroup>
                                </div>
                            </section>
                        </div>
                    </div>
                )}

                {/* Step 2 Content: Only visible in Step 2 OR in Edit Mode */}
                {(step === 2 || isEditing) && (
                    <div className="animate-in fade-in slide-in-from-right-8 duration-300 space-y-12">

                        {/* EDIT MODE: Inventory & Order Summary View */}
                        {isEditing && !showOrderForm ? (
                            <section className="bg-zinc-900/50 p-6 rounded-[6px] border border-zinc-800 space-y-6">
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
                                {/* ... Owned Decals logic ... */}
                                {formData.ownedDecals && formData.ownedDecals.length > 0 ? (
                                    <div className="space-y-3">
                                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Your Inventory</p>
                                        {formData.ownedDecals.map((decal: any, i: number) => (
                                            <div key={i} className={`bg-zinc-900 rounded-[6px] p-4 border flex items-center justify-between transition-colors ${formData.activeDecal === decal.design ? 'border-white' : 'border-zinc-800'}`}>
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
                                                    {formData.activeDecal === decal.design ? (
                                                        <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-white bg-white/10 px-2 py-1 rounded">
                                                            <Eye size={12} /> Live
                                                        </span>
                                                    ) : (
                                                        <button type="button"
                                                            onClick={() => setFormData({ ...formData, activeDecal: decal.design })}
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
                                <Button onClick={() => router.push(`/cars/${initialData?.id}/decals`)} variant="outline" className="w-full">
                                    {formData.ownedDecals && formData.ownedDecals.length > 0 ? `Order More ($${decalPrice})` : `Order Decal ($${decalPrice})`}
                                </Button>
                            </section>
                        ) : (
                            /* DECAL SELECTION GRID */
                            <section className="bg-zinc-900/50 p-6 rounded-[6px] border border-zinc-800">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="bg-white p-2 rounded-[6px] text-black">
                                        <QrCode size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold uppercase tracking-wider text-white leading-none">Select Decal</h3>
                                        <p className="text-xs text-zinc-500 font-bold uppercase mt-1">Optional - $12</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                                    {['holo', 'tag', 'pill-cyber', 'pill-retro', 'none'].map(id => (
                                        <DecalOption key={id} id={id} title={DecalNames[id]} price={id === 'none' ? '' : "$12"} selected={formData.orderDecalDesign === id} onSelect={(id) => setFormData({ ...formData, orderDecalDesign: id })}>
                                            {DecalVisuals[id]}
                                        </DecalOption>
                                    ))}
                                </div>

                                {hasOrder && (
                                    <div className="mt-6 flex items-center justify-between bg-zinc-900 p-4 rounded-[6px] border border-zinc-800">
                                        <span className="text-sm font-bold text-white uppercase tracking-wider">Quantity</span>
                                        <div className="flex items-center gap-4">
                                            <button type="button" onClick={() => handleOrderQuantityChange(-1)} className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-white hover:bg-zinc-700"><Minus size={16} /></button>
                                            <span className="text-xl font-black text-white w-8 text-center">{formData.orderDecalQuantity || 1}</span>
                                            <button type="button" onClick={() => handleOrderQuantityChange(1)} className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-white hover:bg-zinc-700"><Plus size={16} /></button>
                                        </div>
                                    </div>
                                )}
                            </section>
                        )}

                        {/* Checkout Form */}
                        {showCheckout && (
                            <section className="animate-in fade-in slide-in-from-bottom-4 duration-300 md:grid md:grid-cols-2 md:gap-12">
                                <div className="mb-6 md:mb-0">
                                    <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-6 border-b border-zinc-800 pb-2">Shipping</h3>
                                    <div className="bg-zinc-900 border-2 border-zinc-800 rounded-[6px] p-6 space-y-6">
                                        <InputGroup label="Full Name" icon={Truck}> <StyledInput name="shippingName" placeholder="John Doe" value={formData.shippingName || ''} onChange={handleInputChange} required={hasOrder} /> </InputGroup>
                                        <InputGroup label="Street Address"> <StyledInput name="shippingStreet" placeholder="1234 Raceway Dr." value={formData.shippingStreet || ''} onChange={handleInputChange} required={hasOrder} /> </InputGroup>
                                        <div className="grid grid-cols-2 gap-4">
                                            <InputGroup label="City"> <StyledInput name="shippingCity" placeholder="Speedway" value={formData.shippingCity || ''} onChange={handleInputChange} required={hasOrder} /> </InputGroup>
                                            <div className="grid grid-cols-2 gap-4">
                                                <InputGroup label="State"> <StyledInput name="shippingState" placeholder="CA" value={formData.shippingState || ''} onChange={handleInputChange} required={hasOrder} /> </InputGroup>
                                                <InputGroup label="Zip"> <StyledInput name="shippingZip" placeholder="90210" value={formData.shippingZip || ''} onChange={handleInputChange} required={hasOrder} /> </InputGroup>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-6 border-b border-zinc-800 pb-2">Payment</h3>
                                    <div className="bg-zinc-900 border-2 border-zinc-800 rounded-[6px] p-6 space-y-6">
                                        <InputGroup label="Card Number" icon={CreditCard}> <StyledInput name="paymentCard" placeholder="0000 0000 0000 0000" value={formData.paymentCard || ''} onChange={handleInputChange} required={hasOrder} /> </InputGroup>
                                        <div className="grid grid-cols-2 gap-4">
                                            <InputGroup label="Expiry"> <StyledInput name="paymentExp" placeholder="MM/YY" value={formData.paymentExp || ''} onChange={handleInputChange} required={hasOrder} /> </InputGroup>
                                            <InputGroup label="CVC"> <StyledInput name="paymentCvc" placeholder="123" value={formData.paymentCvc || ''} onChange={handleInputChange} required={hasOrder} /> </InputGroup>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        )}
                    </div>
                )}

                {/* Footer/Buttons */}
                <div className="mt-12 pt-8 border-t border-zinc-800 bg-black">
                    <div className="max-w-2xl mx-auto w-full">
                        {!isEditing ? (
                            step === 1 ? (
                                <div className="flex gap-4">
                                    <Button type="button" onClick={() => router.push('/')} variant="outline" className="flex-1">Cancel</Button>
                                    <Button onClick={goNext} className="flex-[2]">Next: Select Decal <ChevronRight size={20} /></Button>
                                </div>
                            ) : (
                                <div className="flex gap-4">
                                    <Button type="button" onClick={() => setStep(1)} variant="outline" className="flex-1">Back</Button>
                                    <Button type="submit" className="flex-[2]">{hasOrder ? `List & Order ($${totalPrice})` : 'Save Listing'} <CheckCircle2 size={20} /></Button>
                                </div>
                            )
                        ) : (
                            <div className="flex gap-4">
                                <Button type="button" onClick={() => router.back()} variant="outline" className="flex-1">Cancel</Button>
                                {showOrderForm && (<Button type="button" onClick={handleCancelOrder} variant="secondary" className="flex-1">Discard Order</Button>)}
                                <Button type="submit" className="flex-[2]">{showOrderForm ? `Save & Order ($${totalPrice})` : 'Save Changes'} <CheckCircle2 size={20} /></Button>
                            </div>
                        )}
                    </div>
                </div>
            </form>
        </div>
    );
};
