import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import Image from 'next/image';

interface GalleryModalProps {
    images: { url: string; type: string }[];
    currentIndex: number;
    setIndex: (index: number) => void;
    onClose: () => void;
}

const AUTOPLAY_DURATION = 5000; // 5 seconds

export const GalleryModal = ({ images, currentIndex, setIndex, onClose }: GalleryModalProps) => {
    const [isPlaying, setIsPlaying] = useState(true);
    const [progress, setProgress] = useState(0);
    const startTimeRef = useRef<number | null>(null);
    const rafRef = useRef<number | null>(null);

    // Reset progress when slide changes
    useEffect(() => {
        setProgress(0);
        startTimeRef.current = null;
    }, [currentIndex]);

    // Animation Loop
    useEffect(() => {
        if (!isPlaying) {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            return;
        }

        const animate = (timestamp: number) => {
            if (!startTimeRef.current) startTimeRef.current = timestamp;
            const elapsed = timestamp - startTimeRef.current;
            const newProgress = Math.min((elapsed / AUTOPLAY_DURATION) * 100, 100);

            setProgress(newProgress);

            if (newProgress < 100) {
                rafRef.current = requestAnimationFrame(animate);
            } else {
                // Time's up, go to next slide
                setIndex((currentIndex + 1) % images.length);
                startTimeRef.current = null; // Reset start time for next slide
                // The useEffect dependency on currentIndex will reset progress
            }
        };

        rafRef.current = requestAnimationFrame(animate);

        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [isPlaying, currentIndex, images.length, setIndex]);

    const handleNext = () => {
        setIndex((currentIndex + 1) % images.length);
    };

    const handlePrev = () => {
        setIndex((currentIndex - 1 + images.length) % images.length);
    };

    const togglePlay = () => {
        setIsPlaying(!isPlaying);
        // If resuming, we need to adjust startTime so progress continues seamlessly?
        // Actually, easiest is to just reset progress on resume or let it restart.
        // For simple UX, let's just reset timer on pause/play toggle if needed, 
        // OR better: Logic above resets `startTime` which resets progress to 0. 
        // To Support PAUSE (Resume from same spot), we need `elapsed` state.
        // Given complexity, "Restart timer for current slide" on Resume is acceptable.
        // Or simple CSS animation approach.
        // Let's stick to the RAF approach which resets current slide timer on interaction for snappy feel.
        // If user pauses, progress freezes?
        // The current logic: Dependency on `isPlaying`. If becomes false, loop stops. `startTime` is lost.
        // When becomes true, `startTime` is null, so it starts from 0.
        // This means "Pause" resets the 5s timer for the current image. That's fine.
    };

    if (!images || images.length === 0) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center animate-in fade-in duration-300">
            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-6 right-6 z-50 p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-black transition-all"
            >
                <X size={24} />
            </button>

            {/* Main Image Container */}
            <div className="relative w-full h-[85vh] flex items-center justify-center">

                {/* Image */}
                <div className="relative w-full h-full max-w-7xl mx-auto px-4 md:px-12">
                    {images[currentIndex].type === 'video' ? (
                        <video
                            src={images[currentIndex].url}
                            className="w-full h-full object-contain"
                            controls
                            autoPlay={isPlaying} // AutoPlay video if global autoplay is on? Or just mute/loop?
                            muted
                            loop
                            playsInline
                        />
                    ) : (
                        <img
                            src={images[currentIndex].url}
                            alt={`Gallery Image ${currentIndex + 1}`}
                            className="w-full h-full object-contain"
                        />
                    )}
                </div>

                {/* Left/Right Navigation Areas (Invisible or Arrows) */}
                <button
                    onClick={handlePrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-4 text-white/50 hover:text-white transition-colors hover:scale-110"
                >
                    <ChevronLeft size={48} />
                </button>
                <button
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-4 text-white/50 hover:text-white transition-colors hover:scale-110"
                >
                    <ChevronRight size={48} />
                </button>
            </div>

            {/* Controls Bar */}
            <div className="absolute bottom-12 flex items-center gap-4 z-50">
                {/* Progress Indicators Container */}
                <div className="bg-zinc-900/90 backdrop-blur-md rounded-full p-1.5 px-3 flex items-center gap-2 h-10 border border-zinc-800">
                    {images.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setIndex(idx)}
                            className={`h-1.5 rounded-full overflow-hidden transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-zinc-800' : 'w-1.5 bg-zinc-700 hover:bg-zinc-600'}`}
                        >
                            {/* Active Slide Progress Fill */}
                            {idx === currentIndex && (
                                <div
                                    className="h-full bg-white rounded-full"
                                    style={{ width: `${progress}%` }}
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Pause/Play Button */}
                <button
                    onClick={togglePlay}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-900/90 backdrop-blur-md border border-zinc-800 text-white hover:bg-zinc-800 transition-colors"
                >
                    {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                </button>
            </div>
        </div>
    );
};
