'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CreditCard, Truck, CheckCircle2, ShieldCheck, Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { InputGroup } from '@/components/ui/InputGroup';
import { StyledInput } from '@/components/ui/StyledInput';
import { DecalVisuals, DecalNames } from '@/components/decal/DecalVisuals';

import { updateCar } from '@/lib/api';

export const CheckoutView = ({ car }: { car: any }) => {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Parse Cart Items
    const itemsParam = searchParams.get('items');
    let cartItems: { id: string, qty: number }[] = [];

    if (itemsParam) {
        cartItems = itemsParam.split(',').map(s => {
            const [id, q] = s.split(':');
            return { id, qty: parseInt(q) };
        });
    } else {
        // Fallback for single item link
        cartItems = [{
            id: searchParams.get('item') || 'holo',
            qty: parseInt(searchParams.get('qty') || '1')
        }];
    }

    const pricePerItem = 12;
    const total = cartItems.reduce((acc, item) => acc + (item.qty * pricePerItem), 0);

    const [formData, setFormData] = useState({
        shippingName: '', shippingStreet: '', shippingCity: '', shippingState: '', shippingZip: '',
        paymentCard: '', paymentExp: '', paymentCvc: ''
    });

    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleInputChange = (e: any) => {
        const { name, value } = e.target;
        setFormData((prev: any) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        try {
            // Update Car Inventory - Create NEW order entries
            const currentOwned = car.ownedDecals || [];

            const newOrders = cartItems.map(item => ({
                design: item.id,
                quantity: item.qty,
                orderedAt: new Date().toISOString()
            }));

            const updatedOwned = [...currentOwned, ...newOrders];

            await updateCar(car.id, { ownedDecals: updatedOwned });
            router.refresh(); // Ensure strict data revalidation

            // Simulate Processing Delay
            setTimeout(() => {
                setIsProcessing(false);
                setIsSuccess(true);
            }, 1000);

        } catch (error) {
            console.error("Purchase failed", error);
            setIsProcessing(false);
            alert("Payment failed. Please try again.");
        }
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8 animate-in fade-in duration-500">
                <div className="w-24 h-24 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mb-6">
                    <CheckCircle2 size={48} />
                </div>
                <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-2">Order Confirmed!</h1>
                <p className="text-zinc-400 mb-8 text-center max-w-md">
                    Thank you, {formData.shippingName.split(' ')[0]}. Your {cartItems.reduce((a, b) => a + b.qty, 0)} items are being prepared.
                </p>
                <Button onClick={() => router.push(`/cars/${car.id}`)}>Return to Listing</Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white pb-32">
            <div className="max-w-4xl mx-auto pt-8 px-4">
                <div className="flex items-center gap-4 mb-8">
                    <Link href={`/cars/${car.id}`} className="p-2 bg-zinc-800 rounded-full hover:bg-zinc-700 inline-flex items-center justify-center">
                        <ArrowLeft size={24} className="text-white" />
                    </Link>
                    <h2 className="text-3xl font-black italic tracking-tighter uppercase">Secure Checkout</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Order Summary */}
                    <div className="order-2 md:order-1">
                        <form onSubmit={handleSubmit} className="space-y-12">
                            <section>
                                <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-6 border-b border-zinc-800 pb-2 flex items-center gap-2">
                                    <Truck size={20} /> Shipping
                                </h3>
                                <div className="bg-zinc-900/50 border border-zinc-800 rounded-[6px] p-6 space-y-6">
                                    <InputGroup label="Full Name"> <StyledInput name="shippingName" placeholder="John Doe" value={formData.shippingName} onChange={handleInputChange} required /> </InputGroup>
                                    <InputGroup label="Street Address"> <StyledInput name="shippingStreet" placeholder="1234 Raceway Dr." value={formData.shippingStreet} onChange={handleInputChange} required /> </InputGroup>
                                    <div className="grid grid-cols-2 gap-4">
                                        <InputGroup label="City"> <StyledInput name="shippingCity" placeholder="Speedway" value={formData.shippingCity} onChange={handleInputChange} required /> </InputGroup>
                                        <div className="grid grid-cols-2 gap-4">
                                            <InputGroup label="State"> <StyledInput name="shippingState" placeholder="CA" value={formData.shippingState} onChange={handleInputChange} required /> </InputGroup>
                                            <InputGroup label="Zip"> <StyledInput name="shippingZip" placeholder="90210" value={formData.shippingZip} onChange={handleInputChange} required /> </InputGroup>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-6 border-b border-zinc-800 pb-2 flex items-center gap-2">
                                    <CreditCard size={20} /> Payment
                                </h3>
                                <div className="bg-zinc-900/50 border border-zinc-800 rounded-[6px] p-6 space-y-6">
                                    <InputGroup label="Card Number"> <StyledInput name="paymentCard" placeholder="0000 0000 0000 0000" value={formData.paymentCard} onChange={handleInputChange} required /> </InputGroup>
                                    <div className="grid grid-cols-2 gap-4">
                                        <InputGroup label="Expiry"> <StyledInput name="paymentExp" placeholder="MM/YY" value={formData.paymentExp} onChange={handleInputChange} required /> </InputGroup>
                                        <InputGroup label="CVC"> <StyledInput name="paymentCvc" placeholder="123" value={formData.paymentCvc} onChange={handleInputChange} required /> </InputGroup>
                                    </div>
                                    <div className="flex items-center gap-2 text-zinc-500 text-xs mt-4 justify-center">
                                        <Lock size={12} /> SSL Encrypted Transaction
                                    </div>
                                </div>
                            </section>

                            <div className="pt-4">
                                <Button type="submit" className="w-full text-lg py-6" disabled={isProcessing}>
                                    {isProcessing ? 'Processing...' : `Pay $${total}.00`}
                                </Button>
                            </div>
                        </form>
                    </div>

                    {/* Cart Summary */}
                    <div className="order-1 md:order-2">
                        <div className="sticky top-8 bg-zinc-900 border border-zinc-800 rounded-[6px] p-6">
                            <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-6 pb-2 border-b border-zinc-800">Order Summary</h3>

                            <div className="space-y-6 mb-6">
                                {cartItems.map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-4">
                                        <div className="w-20 h-20 bg-black rounded-lg border border-zinc-700 flex items-center justify-center p-2 shrink-0">
                                            <div className="transform scale-75 pointer-events-none">
                                                {DecalVisuals[item.id]}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-black uppercase italic text-white">{DecalNames[item.id]}</h4>
                                            <p className="text-zinc-500 text-sm">Physical Decal</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-zinc-500 text-sm">Qty: {item.qty}</span>
                                                <span className="text-zinc-700 text-xs">•</span>
                                                <span className="text-white font-mono text-sm">${item.qty * 12}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3 text-sm border-t border-zinc-800 pt-4">
                                <div className="flex justify-between text-zinc-400">
                                    <span>Subtotal</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-zinc-400">
                                    <span>Shipping</span>
                                    <span>Free</span>
                                </div>
                                <div className="flex justify-between text-white font-bold text-lg pt-4 border-t border-zinc-800 mt-4">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="bg-zinc-800/50 p-3 rounded-lg flex items-center gap-3 mt-6">
                                <ShieldCheck className="text-green-500 shrink-0" size={20} />
                                <p className="text-xs text-zinc-400"><strong>Satisfaction Guaranteed.</strong> High quality outdoor vinyl rated for 5+ years.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
