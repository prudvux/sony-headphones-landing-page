"use client";

import { MotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface CanvasSequenceProps {
    progress: MotionValue<number>;
}

export default function CanvasSequence({ progress }: CanvasSequenceProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);

    // Total frames in the sequence (found 240 in public/images)
    const frameCount = 240;

    // Preload images on mount
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];

            for (let i = 1; i <= frameCount; i++) {
                const img = new Image();
                // Pad with zeros: 1 -> "001", 24 -> "024", etc.
                const filename = `ezgif-frame-${i.toString().padStart(3, "0")}.jpg`;
                img.src = `/images/${filename}`;

                await new Promise<void>((resolve) => {
                    img.onload = () => {
                        setLoadedCount((prev) => prev + 1);
                        resolve();
                    };
                    img.onerror = () => {
                        console.error(`Failed to load image: ${filename}`);
                        resolve(); // Continue anyway to not break the chain
                    };
                });
                loadedImages.push(img);
            }
            setImages(loadedImages);
        };

        loadImages();
    }, []);

    // Render loop
    const render = (frameIndex: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Clear with prompt's background color
        // Note: The image background should ideally match this. 
        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const img = images[frameIndex];
        if (!img) return;

        // Draw image "cover" style (maintain aspect ratio, fill canvas)
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);

        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        ctx.drawImage(
            img,
            0,
            0,
            img.width,
            img.height,
            centerShift_x,
            centerShift_y,
            img.width * ratio,
            img.height * ratio
        );
    };

    useMotionValueEvent(progress, "change", (latest) => {
        if (images.length === 0) return;

        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(latest * (frameCount - 1))
        );

        requestAnimationFrame(() => render(frameIndex));
    });

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            const canvas = canvasRef.current;
            if (canvas) {
                const dpr = window.devicePixelRatio || 1;
                const rect = canvas.getBoundingClientRect();
                canvas.width = rect.width * dpr;
                canvas.height = rect.height * dpr;

                // Redraw current frame if possible
                const p = progress.get();
                const frameIndex = Math.min(
                    frameCount - 1,
                    Math.floor(p * (frameCount - 1))
                );
                // We need to scale context slightly to match high DPI if we were using vectors,
                // but for drawImage with strict pixel coords, we just draw to the larger resolution.
                // However, we must ensure style width/height match rect.

                if (images.length > 0) {
                    render(frameIndex);
                }
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial resize

        return () => window.removeEventListener('resize', handleResize);
    }, [images]); // Re-run when images load to ensure something is drawn

    return (
        <div className="relative w-full h-full bg-[#050505]">
            <canvas
                ref={canvasRef}
                className="absolute inset-0 h-full w-full block"
            />
            {loadedCount < frameCount && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
                    <span className="text-white/20 text-xs uppercase tracking-widest animate-pulse">
                        Loading Experience ({Math.round((loadedCount / frameCount) * 100)}%)
                    </span>
                </div>
            )}
        </div>
    );
}
