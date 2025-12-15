'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { User, MapPin, Package, ShieldCheck, ChevronLeft, Save, QrCode as QrIcon, Car } from 'lucide-react';
import { useRouter } from 'next/navigation';
import QRCode from 'react-qr-code';

interface ProfileData {
    name: string;
    username: string;
    address: string;
}

interface Order {
    id: string;
    item: string;
    quantity: number;
    date: string;
    qrCode: string;
    listingName: string;
    // status and expirationDate are now calculated
}

interface ProfileViewProps {
    initialProfile: ProfileData;
    orders: Order[];
    activeListingsCount: number;
}

export const ProfileView = ({ initialProfile, orders, activeListingsCount }: ProfileViewProps) => {
    const router = useRouter();
    const [profile, setProfile] = useState(initialProfile);
    const [isSaving, setIsSaving] = useState(false);
    const [activeTab, setActiveTab] = useState<'details' | 'orders'>('details');

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const res = await fetch('/api/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(profile),
            });
            if (res.ok) {
                router.refresh();
                // success toast could go here
            }
        } catch (error) {
            console.error('Failed to save profile', error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="pb-24 min-h-screen bg-black text-white">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-black/90 backdrop-blur-md border-b border-zinc-900">
                <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="p-2 -ml-2 hover:bg-zinc-900 rounded-full transition-colors hidden md:block">
                        <ChevronLeft size={24} />
                    </Link>
                    <Link href="/" className="md:hidden">
                        <img src="https://static.wixstatic.com/media/3d98b8_ee017642bd1c485d8832a842c05f496d~mv2.png/v1/fill/w_1602,h_541,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/CurbSpec%20Logo.png" alt="CurbSpec" className="h-8 w-auto object-contain" />
                    </Link>
                    <h1 className="text-lg font-bold uppercase tracking-wider hidden md:block">Profile</h1>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex items-center gap-2 px-4 py-2 bg-white text-black font-bold uppercase text-xs tracking-wider rounded-full hover:bg-zinc-200 disabled:opacity-50 transition-all"
                    >
                        {isSaving ? 'Saving...' : <><Save size={14} /> Save Changes</>}
                    </button>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">

                {/* Profile Header Card */}
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6 md:p-8 mb-8 flex flex-col md:flex-row items-center gap-6 md:gap-8">
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-zinc-800 to-black border-4 border-zinc-800 flex items-center justify-center shrink-0 shadow-xl">
                        <User size={48} className="text-zinc-600" />
                    </div>
                    <div className="text-center md:text-left flex-1">
                        <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-1">{profile.name || 'User Name'}</h2>
                        <p className="text-zinc-500 font-bold uppercase tracking-wider">@{profile.username || 'username'}</p>

                        <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-6">
                            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-3 flex items-center gap-3">
                                <Car size={20} className="text-white" />
                                <div className="text-left">
                                    <p className="text-xs text-zinc-500 font-bold uppercase">Active Listings</p>
                                    <p className="text-xl font-black italic">{activeListingsCount}</p>
                                </div>
                            </div>
                            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-3 flex items-center gap-3">
                                <Package size={20} className="text-white" />
                                <div className="text-left">
                                    <p className="text-xs text-zinc-500 font-bold uppercase">Total Orders</p>
                                    <p className="text-xl font-black italic">{orders.length}</p>
                                </div>
                            </div>

                            {/* Your CurbSpec QR Code */}
                            <div className="bg-white text-black border border-zinc-200 rounded-2xl px-4 py-2 flex items-center gap-3 shadow-lg">
                                <div className="h-10 w-10">
                                    <QRCode
                                        size={256}
                                        style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                        value="https://curbspec.com/profile"
                                        viewBox={`0 0 256 256`}
                                    />
                                </div>
                                <div className="text-left">
                                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-none mb-1">Your</p>
                                    <p className="text-sm font-black uppercase tracking-tighter leading-none">CurbSpec</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs (Mobile Only) */}
                <div className="flex gap-2 mb-6 md:hidden">
                    <button
                        onClick={() => setActiveTab('details')}
                        className={`flex-1 py-3 rounded-xl font-bold uppercase text-xs tracking-wider transition-colors ${activeTab === 'details' ? 'bg-white text-black' : 'bg-zinc-900 text-zinc-400'}`}
                    >
                        Details
                    </button>
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`flex-1 py-3 rounded-xl font-bold uppercase text-xs tracking-wider transition-colors ${activeTab === 'orders' ? 'bg-white text-black' : 'bg-zinc-900 text-zinc-400'}`}
                    >
                        Orders
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Left Column: Edit Details */}
                    <div className={`col-span-1 md:col-span-2 space-y-8 ${activeTab === 'details' ? 'block' : 'hidden md:block'}`}>
                        <div>
                            <h3 className="text-xl font-black italic uppercase tracking-tight mb-4 flex items-center gap-2">
                                <User size={20} /> Personal Information
                            </h3>
                            <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl p-6 space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider ml-1">Full Name</label>
                                    <input
                                        type="text"
                                        value={profile.name}
                                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                        className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white font-medium focus:outline-none focus:border-white transition-colors"
                                        placeholder="Enter your name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider ml-1">Username</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">@</span>
                                        <input
                                            type="text"
                                            value={profile.username}
                                            onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                                            className="w-full bg-black border border-zinc-800 rounded-xl pl-8 pr-4 py-3 text-white font-medium focus:outline-none focus:border-white transition-colors"
                                            placeholder="username"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider ml-1 flex items-center gap-1">
                                        <MapPin size={12} /> Address
                                    </label>
                                    <textarea
                                        value={profile.address}
                                        onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                                        className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white font-medium focus:outline-none focus:border-white transition-colors h-24 resize-none"
                                        placeholder="Enter your shipping address"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Orders */}
                    <div className={`col-span-1 border-l-0 md:border-l border-zinc-800 md:pl-8 ${activeTab === 'orders' ? 'block' : 'hidden md:block'}`}>
                        <h3 className="text-xl font-black italic uppercase tracking-tight mb-4 flex items-center gap-2">
                            <ShieldCheck size={20} /> My Orders
                        </h3>
                        <div className="space-y-4">
                            {orders.map((order) => {
                                // Calculate expiration (30 days from order date)
                                const orderDate = new Date(order.date);
                                const expirationDate = new Date(orderDate);
                                expirationDate.setDate(orderDate.getDate() + 30);

                                const now = new Date();
                                const isExpired = now > expirationDate;
                                const status = isExpired ? 'Expired' : 'Active';
                                const formattedExpiration = expirationDate.toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric'
                                });

                                return (
                                    <div key={order.id} className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-4 hover:bg-zinc-900 transition-colors group">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <p className="font-bold text-sm text-white">{order.item}</p>
                                                {order.listingName && (
                                                    <p className="text-[10px] uppercase font-bold text-zinc-500 mt-0.5 mb-1">
                                                        For: <span className="text-zinc-300">{order.listingName}</span>
                                                    </p>
                                                )}
                                                <p className="text-xs text-zinc-500">Qty: {order.quantity}</p>
                                            </div>
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${status === 'Active' ? 'bg-[#ccff00] text-black' : 'bg-red-900/30 text-red-400 border border-red-900/50'
                                                }`}>
                                                {status}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-4 mt-4 bg-black rounded-xl p-2 border border-zinc-800/50">
                                            <div className="w-12 h-12 bg-white p-1 rounded-lg shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
                                                {/* Used a generic QR code API for visualization */}
                                                <img src={order.qrCode} alt="QR Code" className={`w-full h-full object-contain ${isExpired ? 'grayscale opacity-20' : ''}`} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                                                    {isExpired ? 'Expired On' : 'Expires'}
                                                </p>
                                                <p className={`text-xs font-bold truncate ${isExpired ? 'text-zinc-600 line-through' : 'text-white'}`}>
                                                    {formattedExpiration}
                                                </p>
                                            </div>
                                            {!isExpired && (
                                                <button className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-white">
                                                    <QrIcon size={16} />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
