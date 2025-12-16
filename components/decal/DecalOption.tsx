import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface DecalOptionProps {
    id: string;
    selected: boolean;
    onSelect: (id: string) => void;
    title: string;
    price?: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
}

export const DecalOption = ({ id, selected, onSelect, title, price, children, footer }: DecalOptionProps) => (
    <div
        onClick={() => onSelect(id)}
        className={`relative group cursor-pointer transition-all duration-300 ${selected
            ? 'ring-2 ring-white scale-[1.02] bg-zinc-800'
            : 'hover:bg-zinc-800 bg-zinc-900 opacity-60 hover:opacity-100'
            } rounded-[6px] p-4 border border-zinc-800 flex flex-col items-center gap-4`}
    >
        {children}
        <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selected ? 'border-white bg-white' : 'border-zinc-600'
                    }`}>
                    {selected && <CheckCircle2 size={12} className="text-black" />}
                </div>
                <span className={`text-xs font-bold uppercase tracking-widest ${selected ? 'text-white' : 'text-zinc-500'}`}>
                    {title}
                </span>
            </div>
            {price && <span className="text-[10px] font-mono text-white">{price}</span>}
        </div>
        {footer}
    </div>
);
