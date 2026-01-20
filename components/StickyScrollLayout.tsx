"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import CanvasSequence from "@/components/CanvasSequence";
import TextOverlay from "@/components/TextOverlay";

export default function StickyScrollLayout() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Track scroll progress within the container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <div ref={containerRef} className="relative h-[500vh]">
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
                {/* The 3D/Image Sequence Layer */}
                <CanvasSequence progress={scrollYProgress} />

                {/* Contrast Layer for Readability: Darker (No Blur) */}
                <div className="absolute inset-0 bg-black/60 pointer-events-none z-0" />

                {/* Ambient Neon Glows (Rare/Subtle) */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sony-blue/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen opacity-50" />
                <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-sony-cyan/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen opacity-50" />

                {/* The Text Content Layer */}
                <TextOverlay progress={scrollYProgress} />
            </div>
        </div>
    );
}
