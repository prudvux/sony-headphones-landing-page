"use client";

import { MotionValue, useTransform, motion } from "framer-motion";

interface TextOverlayProps {
    progress: MotionValue<number>; // 0 to 1
}

export default function TextOverlay({ progress }: TextOverlayProps) {
    return (
        <div className="absolute inset-0 z-10 pointer-events-none">
            {/* 
        SECTION 1: HERO (0-15%)
        Centered, bold hero text.
      */}
            <Section opacity={useTransform(progress, [0, 0.1, 0.15], [1, 1, 0])}>
                <div className="text-center px-4 max-w-4xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6 drop-shadow-2xl"
                    >
                        Sony WH-1000XM6
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-2xl md:text-3xl text-white/90 font-medium tracking-wide mb-8"
                    >
                        Silence, <span className="text-transparent bg-clip-text bg-gradient-to-r from-sony-blue to-sony-cyan">perfected.</span>
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.5, delay: 0.5, ease: "linear" }}
                        className="mt-4 text-sm md:text-lg text-white/50 max-w-lg mx-auto leading-relaxed"
                    >
                        Flagship wireless noise cancelling, re‑engineered for a world that never stops.
                    </motion.p>
                </div>
            </Section>

            {/* 
        SECTION 2: ENGINEERING REVEAL (15-40%)
        Left aligned, emerging from left.
      */}
            <Section
                opacity={useTransform(progress, [0.15, 0.20, 0.35, 0.40], [0, 1, 1, 0])}
                x={useTransform(progress, [0.15, 0.25], [-50, 0])}
            >
                <div className="absolute left-6 md:left-24 top-1/2 -translate-y-1/2 max-w-lg text-left pr-6">
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
                        Precision-engineered <br />
                        <span className="text-gray-500">for silence.</span>
                    </h2>
                    <p className="text-lg md:text-xl text-white/80 mb-6 font-light leading-relaxed">
                        Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.
                    </p>
                    <p className="text-sm md:text-base text-white/40 border-l-2 border-sony-blue pl-4">
                        Every component is tuned for balance, power, and comfort—hour after hour.
                    </p>
                </div>
            </Section>

            {/* 
        SECTION 3: NOISE CANCELLING (40-65%)
        Right aligned, smart features.
      */}
            <Section
                opacity={useTransform(progress, [0.40, 0.45, 0.60, 0.65], [0, 1, 1, 0])}
                x={useTransform(progress, [0.40, 0.50], [50, 0])}
            >
                <div className="absolute right-6 md:right-24 top-1/2 -translate-y-1/2 max-w-lg text-right pl-6">
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                        Adaptive noise cancelling, <br />
                        <span className="text-sony-cyan">redefined.</span>
                    </h2>
                    <ul className="space-y-6 text-lg text-white/70 flex flex-col items-end">
                        <li className="flex items-center justify-end gap-3 group">
                            <span className="group-hover:text-white transition-colors">Multi-microphone array listens in every direction</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-sony-cyan shadow-[0_0_10px_#00D6FF]" />
                        </li>
                        <li className="flex items-center justify-end gap-3 group">
                            <span className="group-hover:text-white transition-colors">Real-time noise analysis adjusts to your environment</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-sony-cyan shadow-[0_0_10px_#00D6FF]" />
                        </li>
                        <li className="flex items-center justify-end gap-3 group">
                            <span className="group-hover:text-white transition-colors">Your music stays pure—planes, trains, and crowds fade away</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-sony-cyan shadow-[0_0_10px_#00D6FF]" />
                        </li>
                    </ul>
                </div>
            </Section>

            {/* 
        SECTION 4: SOUND & UPSCALING (65-85%)
        Balanced layout, bottom-center or left-offset to avoid blocking reassembling parts.
      */}
            <Section opacity={useTransform(progress, [0.65, 0.70, 0.80, 0.85], [0, 1, 1, 0])}>
                <div className="text-center max-w-3xl mx-auto px-4 mt-[30vh]"> {/* Offset down slightly */}
                    <div className="inline-block px-3 py-1 mb-6 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                        <p className="text-xs font-mono tracking-widest text-sony-cyan uppercase">AI-Enhanced Audio Upscaling</p>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
                        Immersive, <span className="text-transparent bg-clip-text bg-gradient-to-r from-sony-blue to-sony-cyan">lifelike sound.</span>
                    </h2>
                    <p className="text-xl md:text-2xl text-white/80 mb-6 font-light">
                        High-performance drivers unlock detail, depth, and texture in every track.
                    </p>
                </div>
            </Section>

            {/* 
        SECTION 5: REASSEMBLY & CTA (85-100%)
        Final CTA state.
      */}
            <Section opacity={useTransform(progress, [0.85, 0.90, 1], [0, 1, 1])}>
                <div className="text-center px-4 max-w-4xl mx-auto mb-[10vh]">
                    <h2 className="text-5xl md:text-8xl font-bold text-white mb-8 tracking-tighter">
                        Hear everything. <br />
                        <span className="text-white/30">Feel nothing else.</span>
                    </h2>
                    <p className="text-xl text-white/60 mb-12 max-w-md mx-auto">
                        WH‑1000XM6. Designed for focus, crafted for comfort.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 items-center justify-center pointer-events-auto">
                        <button className="px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                            Experience WH-1000XM6
                        </button>
                        <button className="text-white/60 hover:text-white text-lg font-medium transition-colors flex items-center gap-2 group">
                            See full specs
                            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                        </button>
                    </div>
                </div>
            </Section>
        </div>
    );
}

function Section({ children, opacity, x }: { children: React.ReactNode; opacity: MotionValue<number>; x?: MotionValue<number> }) {
    return (
        <motion.div
            style={{ opacity, x }}
            className="absolute inset-0 flex items-center justify-center p-6 w-full h-full"
        >
            {children}
        </motion.div>
    );
}
