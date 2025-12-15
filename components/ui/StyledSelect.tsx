import React from 'react';
import { ChevronRight } from 'lucide-react';

interface StyledSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    options: string[];
}

export const StyledSelect = ({ options, ...props }: StyledSelectProps) => (
    <div className="relative">
        <select
            {...props}
            className="w-full bg-zinc-900 border-b-2 border-zinc-800 text-white text-lg py-3 px-2 focus:outline-none focus:border-white transition-colors appearance-none font-medium cursor-pointer"
        >
            {options.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
            ))}
        </select>
        <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
            <ChevronRight className="rotate-90" size={20} />
        </div>
    </div>
);
