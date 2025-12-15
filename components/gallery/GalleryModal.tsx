import React from 'react';
import { X, ChevronRight } from 'lucide-react';

interface GalleryModalProps {
    images: Array<{ url: string; type: string }>;
    currentIndex: number;
    setIndex: React.Dispatch<React.SetStateAction<number>>;
    onClose: () => void;
}

export const GalleryModal = ({ images, currentIndex, setIndex, onClose }: GalleryModalProps) => {
    const currentMedia = images[currentIndex];

    const handleNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIndex((prev) => (prev + 1) % images.length);
    };

    const handlePrev = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <div className="fixed inset-0 z-[150] bg-black flex flex-col items-center justify-center animate-in fade-in duration-300" onClick={onClose}>
            <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 bg-zinc-800 rounded-full text-white hover:bg-white hover:text-black transition-colors z-50"
            >
                <X size={24} />
            </button>

            <div className="w-full h-full p-4 md:p-12 flex items-center justify-center relative">
                {currentMedia.type === 'video' ? (
                    <video
                        src={currentMedia.url}
                        controls
                        autoPlay
                        className="max-w-full max-h-full object-contain"
                        onClick={(e) => e.stopPropagation()}
                        playsInline
                    />
                ) : (
                    <img
                        src={currentMedia.url}
                        alt="Gallery"
                        className="max-w-full max-h-full object-contain select-none"
                        onClick={(e) => e.stopPropagation()}
                    />
                )}

                {images.length > 1 && (
                    <>
                        <button
                            onClick={handlePrev}
                            className="absolute left-4 md:left-8 p-4 bg-black/50 hover:bg-white text-white hover:text-black rounded-full transition-all backdrop-blur-md"
                        >
                            <ChevronRight size={32} className="rotate-180" />
                        </button>
                        <button
                            onClick={handleNext}
                            className="absolute right-4 md:right-8 p-4 bg-black/50 hover:bg-white text-white hover:text-black rounded-full transition-all backdrop-blur-md"
                        >
                            <ChevronRight size={32} />
                        </button>
                    </>
                )}
            </div>

            <div className="absolute bottom-8 left-0 right-0 text-center">
                <span className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-white font-bold font-mono tracking-widest text-sm border border-white/10">
                    {currentIndex + 1} / {images.length}
                </span>
            </div>
        </div>
    );
};
