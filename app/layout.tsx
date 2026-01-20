import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sony WH-1000XM6 | Silence, Perfected",
  description: "Experience the next level of silence with Sony WH-1000XM6 noise canceling headphones.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body
        className={cn(
          inter.variable,
          "bg-black text-white font-sans overflow-x-hidden selection:bg-sony-blue/30"
        )}
      >
        {children}
      </body>
    </html>
  );
}
