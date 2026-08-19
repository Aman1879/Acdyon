"use client";

import React, { useState, useRef } from "react";
import { ChevronRight, Sparkles, Menu, X } from "lucide-react";
import confetti from "canvas-confetti";

interface NavbarProps {
  onOpenPreOrder: () => void;
}

export default function Navbar({ onOpenPreOrder }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const clickCountRef = useRef<number>(0);
  const lastClickTimeRef = useRef<number>(0);

  // CTA Pre-Order Trigger
  const triggerConfetti = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.1 },
      colors: ["#0050ff", "#00d6ff", "#ffffff"],
    });
    setMobileMenuOpen(false);
    onOpenPreOrder();
  };

  // Interactive Easter Egg: 5 Clicks on "SONY" logo triggers engineering celebration
  const handleLogoClick = () => {
    const now = Date.now();
    if (now - lastClickTimeRef.current > 2000) {
      clickCountRef.current = 1;
    } else {
      clickCountRef.current += 1;
    }
    lastClickTimeRef.current = now;

    if (clickCountRef.current === 5) {
      clickCountRef.current = 0;
      console.log("🎧 SONY Acoustics: WH-1000XM6 engineering mode activated.");

      // Dual-cannon burst
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.15 },
        colors: ["#00d6ff", "#0050ff", "#ffffff"],
      });
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.15 },
        colors: ["#00d6ff", "#0050ff", "#ffffff"],
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 backdrop-blur-md bg-[#050505]/80 border-b border-white/5 flex items-center transition-all duration-300">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-12 flex items-center justify-between h-full">
        {/* Left: Brand Logo & Easter Egg Target */}
        <div
          onClick={handleLogoClick}
          className="flex items-center space-x-2 sm:space-x-3 group cursor-pointer select-none"
          title="SONY WH-1000XM6"
        >
          <span className="font-extrabold text-base sm:text-xl tracking-tight text-white group-hover:text-[#00d6ff] transition-colors">
            SONY
          </span>
          <span className="text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-white/80 font-mono tracking-wider border border-white/10">
            WH-1000XM6
          </span>
        </div>

        {/* Center: Desktop Navigation (Strictly hidden on 390px mobile screens) */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 text-xs font-medium text-white/70 tracking-wide uppercase font-mono">
          <a href="#overview" className="hover:text-[#00d6ff] transition-colors">
            Overview
          </a>
          <a href="#engineering" className="hover:text-[#00d6ff] transition-colors">
            Acoustics
          </a>
          <a href="#anc" className="hover:text-[#00d6ff] transition-colors">
            ANC
          </a>
          <a href="#specs" className="hover:text-[#00d6ff] transition-colors">
            Specs
          </a>
        </nav>

        {/* Right: Primary CTA & Mobile Hamburger */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <button
            onClick={triggerConfetti}
            className="relative group overflow-hidden rounded-full p-[1px] focus:outline-none transition-transform active:scale-95"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#0050ff] to-[#00d6ff] rounded-full opacity-90 blur-[2px] group-hover:opacity-100 transition-opacity" />
            <span className="relative flex items-center space-x-1.5 px-3 sm:px-4 py-1.5 rounded-full bg-[#09090b] text-[11px] sm:text-xs font-semibold text-white group-hover:bg-[#0d0e12] transition-colors whitespace-nowrap">
              <Sparkles className="w-3 h-3 text-[#00d6ff] animate-pulse" />
              <span>Pre-order XM6</span>
              <ChevronRight className="w-3 h-3 text-white/60 group-hover:translate-x-0.5 transition-transform hidden sm:inline-block" />
            </span>
          </button>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-14 left-0 right-0 px-6 py-4 border-b border-white/10 bg-[#050505]/95 backdrop-blur-xl space-y-3 text-center">
          <a
            href="#overview"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-white/80 hover:text-white font-medium"
          >
            Overview
          </a>
          <a
            href="#engineering"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-white/80 hover:text-white font-medium"
          >
            Acoustics
          </a>
          <a
            href="#anc"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-white/80 hover:text-white font-medium"
          >
            Adaptive ANC
          </a>
          <a
            href="#specs"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-white/80 hover:text-white font-medium"
          >
            Datasheet Specs
          </a>
        </div>
      )}
    </header>
  );
}
