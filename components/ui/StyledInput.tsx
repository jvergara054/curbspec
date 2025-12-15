import React from 'react';

export const StyledInput = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input
        {...props}
        className="w-full bg-zinc-900 border-b-2 border-zinc-800 text-white text-lg py-3 px-2 focus:outline-none focus:border-white transition-colors placeholder-zinc-600 font-medium"
    />
);
