import React from 'react';
import { LucideIcon } from 'lucide-react';

interface InputGroupProps {
    label: string;
    children: React.ReactNode;
    icon?: LucideIcon;
    action?: React.ReactNode;
}

export const InputGroup = ({ label, children, icon: Icon, action }: InputGroupProps) => (
    <div className="mb-6">
        <div className="flex justify-between items-end mb-2">
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                {Icon && <Icon size={14} className="text-white" />}
                {label}
            </label>
            {action && action}
        </div>
        {children}
    </div>
);
