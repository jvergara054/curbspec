'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
    LayoutDashboard, Package, Users, Car, Search, Filter,
    MoreHorizontal, CheckCircle2, XCircle, Clock, Truck,
    Printer, Download, ExternalLink, ChevronRight
} from 'lucide-react';
import QRCode from 'react-qr-code';

// Mock Data Types
interface AdminOrder {
    id: string;
    customerName: string;
    shippingAddress: string;
    decalType: string; // 'holo', 'tag', etc.
    quantity: number;
    status: 'pending' | 'processing' | 'shipped';
    date: string;
    carDetails: string; // e.g., "2024 Porsche 911 GT3 RS"
    qrValue: string; // The URL/Data to be embedded in the QR
}

interface AdminUser {
    id: string;
    username: string;
    email: string;
    joinDate: string;
    listingsCount: number;
}

interface AdminListing {
    id: string;
    user: string;
    title: string;
    price: string;
    status: 'active' | 'sold';
    date: string;
}

// Mock Data
const MOCK_ORDERS: AdminOrder[] = [
    {
        id: "ORD-7782-XJ",
        customerName: "Jonathan Vergara",
        shippingAddress: "123 Speedway Lane, Los Angeles, CA 90210",
        decalType: "holo",
        quantity: 1,
        status: "pending",
        date: "2025-12-14",
        carDetails: "2024 Honda Civic Type-R",
        qrValue: "https://curbspec.com/c/1765762213378"
    },
    {
        id: "ORD-9921-MC",
        customerName: "Sarah Connor",
        shippingAddress: "456 Future Blvd, Austin, TX 78701",
        decalType: "tag",
        quantity: 2,
        status: "processing",
        date: "2025-12-13",
        carDetails: "2023 Mini Cooper JCW",
        qrValue: "https://curbspec.com/c/1765759489555"
    },
    {
        id: "ORD-3321-PL",
        customerName: "Mike Lowrey",
        shippingAddress: "789 Ocean Drive, Miami, FL 33139",
        decalType: "pill-cyber",
        quantity: 1,
        status: "shipped",
        date: "2025-12-10",
        carDetails: "2023 Porsche 911 GT3 RS",
        qrValue: "https://curbspec.com/c/1"
    }
];

export const AdminView = () => {
    const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'listings' | 'users'>('orders');
    const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);

    return (
        <div className="min-h-screen bg-black text-white flex">
            {/* Sidebar Navigation */}
            <aside className="w-64 border-r border-zinc-800 p-6 flex-shrink-0 hidden md:flex flex-col">
                <div className="mb-10">
                    <h1 className="text-2xl font-black tracking-tighter">CSPEC_<span className="text-zinc-600 text-sm font-normal tracking-normal ml-2">ADMIN</span></h1>
                </div>

                <nav className="space-y-2 flex-1">
                    <button
                        onClick={() => setActiveTab('dashboard')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-bold text-sm uppercase tracking-wider ${activeTab === 'dashboard' ? 'bg-white text-black' : 'text-zinc-500 hover:bg-zinc-900 hover:text-white'}`}
                    >
                        <LayoutDashboard size={20} /> Dashboard
                    </button>
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-bold text-sm uppercase tracking-wider ${activeTab === 'orders' ? 'bg-white text-black' : 'text-zinc-500 hover:bg-zinc-900 hover:text-white'}`}
                    >
                        <Package size={20} /> Orders
                        <span className="ml-auto bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded-full">3</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('listings')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-bold text-sm uppercase tracking-wider ${activeTab === 'listings' ? 'bg-white text-black' : 'text-zinc-500 hover:bg-zinc-900 hover:text-white'}`}
                    >
                        <Car size={20} /> Listings
                    </button>
                    <button
                        onClick={() => setActiveTab('users')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-bold text-sm uppercase tracking-wider ${activeTab === 'users' ? 'bg-white text-black' : 'text-zinc-500 hover:bg-zinc-900 hover:text-white'}`}
                    >
                        <Users size={20} /> Users
                    </button>
                </nav>

                <div className="pt-6 border-t border-zinc-900">
                    <Link href="/" className="flex items-center gap-3 text-zinc-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-wider">
                        <ExternalLink size={16} /> Live Site
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto max-h-screen">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">
                            {activeTab === 'orders' ? 'Decal Orders' : activeTab}
                        </h2>
                        <p className="text-zinc-500 font-bold uppercase tracking-wider text-xs mt-1">
                            Manage inventory and fulfillment
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <div className="relative">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="bg-zinc-900 border border-zinc-800 rounded-full pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-white transition-colors w-64"
                            />
                        </div>
                        <button className="w-10 h-10 flex items-center justify-center rounded-full border border-zinc-800 hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors">
                            <Filter size={16} />
                        </button>
                    </div>
                </header>

                {/* Orders View */}
                {activeTab === 'orders' && (
                    <div className="space-y-6">
                        {/* Stats Cards */}
                        <div className="grid grid-cols-3 gap-6">
                            <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
                                <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">Pending Fulfillment</p>
                                <p className="text-4xl font-black italic">12</p>
                            </div>
                            <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
                                <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">Revenue (Mo)</p>
                                <p className="text-4xl font-black italic">$1,240</p>
                            </div>
                            <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
                                <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">Avg. Ship Time</p>
                                <p className="text-4xl font-black italic">1.2 <span className="text-lg not-italic font-bold text-zinc-500">days</span></p>
                            </div>
                        </div>

                        {/* Recent Orders Table */}
                        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-zinc-800 bg-black/40">
                                            <th className="p-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Order ID</th>
                                            <th className="p-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Customer</th>
                                            <th className="p-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Item</th>
                                            <th className="p-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Date</th>
                                            <th className="p-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Status</th>
                                            <th className="p-4 text-xs font-bold text-zinc-500 uppercase tracking-wider text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-800">
                                        {MOCK_ORDERS.map(order => (
                                            <tr key={order.id} className="hover:bg-zinc-800/50 transition-colors cursor-pointer group" onClick={() => setSelectedOrder(order)}>
                                                <td className="p-4 font-mono text-sm text-zinc-300 group-hover:text-white transition-colors">{order.id}</td>
                                                <td className="p-4">
                                                    <p className="font-bold text-white text-sm">{order.customerName}</p>
                                                    <p className="text-xs text-zinc-500 truncate max-w-[200px]">{order.shippingAddress}</p>
                                                </td>
                                                <td className="p-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center text-xs font-bold uppercase border border-zinc-700">
                                                            QR
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-white text-sm uppercase">{order.decalType}</p>
                                                            <p className="text-xs text-zinc-500">Qty: {order.quantity}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="p-4 text-sm text-zinc-400">{order.date}</td>
                                                <td className="p-4">
                                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${order.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                                                            order.status === 'shipped' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                                                'bg-blue-500/10 text-blue-500 border-blue-500/20'
                                                        }`}>
                                                        {order.status === 'pending' && <Clock size={10} />}
                                                        {order.status === 'shipped' && <CheckCircle2 size={10} />}
                                                        {order.status === 'processing' && <Package size={10} />}
                                                        {order.status}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-right">
                                                    <button className="p-2 hover:bg-white hover:text-black rounded-lg transition-colors text-zinc-500">
                                                        <MoreHorizontal size={16} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* Order Details Sidemodal */}
            {selectedOrder && (
                <div className="w-96 border-l border-zinc-800 bg-zinc-950 p-6 flex flex-col h-screen overflow-y-auto animate-in slide-in-from-right duration-300">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white transition-all">Order Details</h3>
                            <p className="font-mono text-zinc-500 text-sm mt-1">{selectedOrder.id}</p>
                        </div>
                        <button onClick={() => setSelectedOrder(null)} className="p-2 bg-zinc-900 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
                            <XCircle size={20} />
                        </button>
                    </div>

                    {/* QR Code Action Card */}
                    <div className="bg-white rounded-xl p-6 text-black mb-8 shadow-2xl relative overflow-hidden group">
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="bg-zinc-100 p-4 rounded-xl mb-4 border border-zinc-200 w-full aspect-square flex items-center justify-center">
                                <div style={{ height: "auto", margin: "0 auto", maxWidth: "100%", width: "100%" }}>
                                    <QRCode
                                        size={256}
                                        style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                        value={selectedOrder.qrValue}
                                        viewBox={`0 0 256 256`}
                                    />
                                </div>
                            </div>
                            <h4 className="font-black text-xl uppercase tracking-tight mb-2">Print Asset</h4>
                            <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mb-6">
                                {selectedOrder.decalType} • Qty: {selectedOrder.quantity}
                            </p>

                            <button className="w-full py-3 bg-black text-white rounded-lg font-bold uppercase text-xs tracking-wider hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2">
                                <Printer size={16} /> Print Label
                            </button>
                            <button className="w-full py-3 mt-2 text-black border border-zinc-200 rounded-lg font-bold uppercase text-xs tracking-wider hover:bg-zinc-50 transition-colors flex items-center justify-center gap-2">
                                <Download size={16} /> Download Vector
                            </button>
                        </div>
                    </div>

                    {/* Shipping Info */}
                    <div className="space-y-6 flex-1">
                        <div>
                            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                                <Truck size={14} /> Shipping Destination
                            </h4>
                            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                                <p className="font-bold text-white mb-1">{selectedOrder.customerName}</p>
                                <p className="text-zinc-400 text-sm leading-relaxed">{selectedOrder.shippingAddress}</p>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                                <Car size={14} /> Linked Vehicle
                            </h4>
                            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                                <p className="font-bold text-white text-sm">{selectedOrder.carDetails}</p>
                                <Link href={selectedOrder.qrValue.replace('https://curbspec.com', '')} target="_blank" className="text-[10px] font-bold uppercase text-blue-400 hover:text-blue-300 mt-2 flex items-center gap-1">
                                    View Live Listing <ChevronRight size={10} />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-8 pt-6 border-t border-zinc-900">
                        {selectedOrder.status !== 'shipped' ? (
                            <button className="w-full py-4 bg-[#ccff00] hover:bg-[#b3e600] text-black font-black uppercase italic tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2">
                                <CheckCircle2 size={20} /> Mark as Shipped
                            </button>
                        ) : (
                            <div className="text-center py-3 bg-zinc-900 rounded-xl border border-zinc-800">
                                <p className="text-green-500 font-bold uppercase text-xs tracking-wider flex items-center justify-center gap-2">
                                    <CheckCircle2 size={14} /> Order Completed
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
