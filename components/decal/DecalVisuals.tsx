import React from 'react';
import { QrCode, Ban } from 'lucide-react';

export const DecalVisuals: Record<string, React.ReactNode> = {
    holo: (
        <div className="w-16 h-24 rounded-[6px] bg-gradient-to-br from-cyan-300 via-purple-300 to-yellow-200 p-1 flex items-center justify-center">
            <QrCode size={12} className="text-black/50" />
        </div>
    ),
    tag: (
        <div className="w-8 h-24 rounded-full bg-black border border-white flex flex-col items-center justify-end pb-2">
            <QrCode size={8} className="text-white" />
        </div>
    ),
    'pill-cyber': (
        <div className="w-full h-8 rounded-full bg-black border border-white flex items-center justify-end px-2">
            <QrCode size={12} className="text-white" />
        </div>
    ),
    'pill-retro': (
        <div className="w-full h-8 rounded-full bg-zinc-200 border border-black flex items-center justify-end px-2">
            <QrCode size={12} className="text-black" />
        </div>
    ),
    none: (
        <div className="w-16 h-24 rounded-[6px] border-2 border-dashed border-zinc-700 p-1 flex items-center justify-center">
            <Ban size={24} className="text-zinc-600" />
        </div>
    )
};

export const DecalNames: Record<string, string> = {
    holo: 'Holo Ticket',
    tag: 'Tech Tag',
    'pill-cyber': 'Cyber Pill',
    'pill-retro': 'Global Badge',
    none: 'No Thanks'
};
