"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    // Transform opacity based on scroll position
    const opacity = useTransform(scrollY, [0, 50], [0, 1]);
    const blur = useTransform(scrollY, [0, 50], [0, 12]);

    return (
        <motion.nav
            style={{
                backgroundColor: useTransform(
                    scrollY,
                    [0, 50],
                    ["rgba(5, 5, 5, 0)", "rgba(5, 5, 5, 0.75)"]
                ),
                backdropFilter: useTransform(scrollY, [0, 50], ["blur(0px)", "blur(12px)"]),
                opacity: useTransform(scrollY, [0, 20], [0, 1]), // Starts invisible, fades in quickly
                borderBottom: useTransform(
                    scrollY,
                    [0, 50],
                    ["1px solid rgba(255, 255, 255, 0)", "1px solid rgba(255, 255, 255, 0.05)"]
                ),
            }}
            className="fixed top-0 left-0 right-0 z-50 h-[60px] flex items-center justify-between px-6 md:px-12 transition-all duration-300 pointer-events-auto"
        >
            {/* Left: Logo */}
            <div className="flex items-center">
                <span className="text-white font-semibold text-lg tracking-tight hover:text-white/80 transition-colors cursor-pointer">
                    WH-1000XM6
                </span>
            </div>

            {/* Center: Links */}
            <div className="hidden md:flex items-center gap-8">
                {["Overview", "Technology", "Noise Cancelling", "Specs", "Buy"].map((item) => (
                    <Link
                        key={item}
                        href={`#${item.toLowerCase().replace(" ", "-")}`}
                        className="text-white/70 hover:text-white text-sm font-medium transition-colors duration-200"
                    >
                        {item}
                    </Link>
                ))}
            </div>

            {/* Right: CTA */}
            <div className="flex items-center gap-4">
                <button className="group relative px-5 py-2 rounded-full bg-blue-600 text-white text-xs md:text-sm font-semibold overflow-hidden transition-all hover:shadow-[0_0_20px_rgba(0,80,255,0.4)]">
                    <div className="absolute inset-0 bg-gradient-to-r from-sony-blue to-sony-cyan opacity-100 group-hover:opacity-90 transition-opacity" />
                    <span className="relative z-10 flex items-center gap-1">
                        Experience WH-1000XM6
                    </span>
                </button>
            </div>
        </motion.nav>
    );
}
