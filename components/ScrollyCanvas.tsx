"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Cpu,
  Mic,
  Volume2,
  Sparkles,
  ChevronDown,
  Activity,
  Layers,
  ArrowRight,
  Zap,
  Battery,
} from "lucide-react";
import confetti from "canvas-confetti";

const TOTAL_FRAMES = 240;

interface ScrollyCanvasProps {
  onOpenPreOrder: () => void;
}

export default function ScrollyCanvas({ onOpenPreOrder }: ScrollyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);
  const targetFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const animationFrameId = useRef<number | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadProgress, setLoadProgress] = useState<number>(0);

  // Framer Motion useScroll hook bound to the 500vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Storytelling Section 1: Hero (0% - 22%)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12, 0.18, 0.22], [1, 1, 0.4, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.18, 0.22], [0, 0, -35]);

  // Storytelling Section 2: Acoustic Engineering (22% - 47%)
  const acousticOpacity = useTransform(scrollYProgress, [0.20, 0.26, 0.42, 0.48], [0, 1, 1, 0]);
  const acousticX = useTransform(scrollYProgress, [0.20, 0.26, 0.42, 0.48], [-30, 0, 0, -30]);

  // Storytelling Section 3: Adaptive ANC (48% - 75%)
  const ancOpacity = useTransform(scrollYProgress, [0.48, 0.54, 0.70, 0.76], [0, 1, 1, 0]);
  const ancX = useTransform(scrollYProgress, [0.48, 0.54, 0.70, 0.76], [30, 0, 0, 30]);

  // Storytelling Section 4: Honest Specs & Pre-order CTA (76% - 100%)
  const specsOpacity = useTransform(scrollYProgress, [0.76, 0.83, 0.98, 1], [0, 1, 1, 1]);
  const specsY = useTransform(scrollYProgress, [0.76, 0.83], [35, 0]);
  const specsScale = useTransform(scrollYProgress, [0.76, 0.83], [0.96, 1]);

  // Find the closest loaded image so the canvas never draws a black/blank frame
  const getRenderableImage = useCallback((index: number): HTMLImageElement | null => {
    const images = imagesRef.current;
    if (!images || images.length === 0) return null;

    const direct = images[index];
    if (direct && direct.complete && (direct.naturalWidth || direct.width) > 0) {
      return direct;
    }

    // Search outwards from requested frame index for closest loaded frame
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const prevIdx = index - offset;
      if (prevIdx >= 0) {
        const prevImg = images[prevIdx];
        if (prevImg && prevImg.complete && (prevImg.naturalWidth || prevImg.width) > 0) {
          return prevImg;
        }
      }

      const nextIdx = index + offset;
      if (nextIdx < TOTAL_FRAMES) {
        const nextImg = images[nextIdx];
        if (nextImg && nextImg.complete && (nextImg.naturalWidth || nextImg.width) > 0) {
          return nextImg;
        }
      }
    }

    return null;
  }, []);

  // High-DPI Canvas Rendering Engine with 6% bottom crop to eliminate watermarks
  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const img = getRenderableImage(frameIndex);
      if (!img) return;

      const imgWidth = img.naturalWidth || img.width;
      const imgHeight = img.naturalHeight || img.height;
      if (!imgWidth || !imgHeight) return;

      // Handle Retina / Hi-DPI displays using devicePixelRatio
      const dpr = Math.max(window.devicePixelRatio || 1, 1);
      const targetWidth = Math.floor(window.innerWidth * dpr);
      const targetHeight = Math.floor(window.innerHeight * dpr);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      // Crop bottom 6% to remove any generator watermark artifacts from source frames
      const sourceWidth = imgWidth;
      const sourceHeight = imgHeight * 0.94;

      // True object-cover responsive aspect ratio calculations
      const hRatio = canvas.width / sourceWidth;
      const vRatio = canvas.height / sourceHeight;
      const scale = Math.max(hRatio, vRatio);

      const shiftX = (canvas.width - sourceWidth * scale) / 2;
      const shiftY = (canvas.height - sourceHeight * scale) / 2;

      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(
        img,
        0,
        0,
        sourceWidth,
        sourceHeight,
        shiftX,
        shiftY,
        sourceWidth * scale,
        sourceHeight * scale
      );
    },
    [getRenderableImage]
  );

  // Preload all frames on mount with multi-format fallback
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    const onFrameSettled = (index: number) => {
      loadedCount++;
      setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));

      if (loadedCount >= Math.min(TOTAL_FRAMES, 20)) {
        setIsLoading(false);
      }

      if (index === 0 && currentFrameRef.current === 0) {
        drawFrame(0);
      }
    };

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const pad3 = String(i).padStart(3, "0");
      const pad4 = String(i).padStart(4, "0");

      // Primary source: /sequence/ezgif-frame-001.jpg
      img.src = `/sequence/ezgif-frame-${pad3}.jpg`;

      img.onload = () => onFrameSettled(i - 1);
      img.onerror = () => {
        // Fallback 1: /frames/frame_001.jpg
        img.onerror = () => {
          // Fallback 2: /frames/frame_0001.jpg
          img.onerror = () => {
            // Fallback 3: /frames/ezgif-frame-001.jpg
            img.onerror = () => onFrameSettled(i - 1);
            img.src = `/frames/ezgif-frame-${pad3}.jpg`;
          };
          img.src = `/frames/frame_${pad4}.jpg`;
        };
        img.src = `/frames/frame_${pad3}.jpg`;
      };

      images.push(img);
    }

    imagesRef.current = images;
  }, [drawFrame]);

  // Update target frame index based on Framer Motion scroll progress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    const targetIdx = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.floor(clamped * (TOTAL_FRAMES - 1)))
    );
    targetFrameRef.current = targetIdx;
  });

  // Smooth lerp 60fps requestAnimationFrame render loop
  useEffect(() => {
    const renderLoop = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.001) {
        currentFrameRef.current += diff * 0.25;
      } else {
        currentFrameRef.current = targetFrameRef.current;
      }

      const idx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(currentFrameRef.current))
      );

      if (idx !== lastDrawnFrameRef.current) {
        drawFrame(idx);
        lastDrawnFrameRef.current = idx;
      }

      animationFrameId.current = requestAnimationFrame(renderLoop);
    };

    animationFrameId.current = requestAnimationFrame(renderLoop);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [drawFrame]);

  // Handle window resizing
  useEffect(() => {
    const handleResize = () => {
      const idx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(currentFrameRef.current))
      );
      drawFrame(idx);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);

  const triggerCtaConfetti = () => {
    confetti({
      particleCount: 90,
      spread: 90,
      origin: { y: 0.75 },
      colors: ["#0050ff", "#00d6ff", "#ffffff"],
    });
    onOpenPreOrder();
  };

  return (
    <div
      ref={containerRef}
      id="overview"
      className="relative h-[500vh] w-full bg-[#050505]"
    >
      {/* Preloader Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white p-6"
          >
            <div className="flex flex-col items-center space-y-6 max-w-sm text-center">
              <div className="relative flex items-center justify-center">
                <div className="w-20 h-20 rounded-full border-2 border-[#0050ff]/20 border-t-[#00d6ff] animate-spin" />
                <Layers className="w-8 h-8 text-[#00d6ff] absolute" />
              </div>

              <div className="space-y-1">
                <span className="font-extrabold tracking-tight text-2xl text-white block">
                  SONY WH-1000XM6
                </span>
                <span className="text-xs text-[#00d6ff] font-mono tracking-widest block uppercase">
                  Loading Acoustic Engine • {loadProgress}%
                </span>
              </div>

              <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/5">
                <div
                  className="h-full bg-gradient-to-r from-[#0050ff] to-[#00d6ff] rounded-full transition-all duration-150"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Strictly Sticky Canvas Viewport Container */}
      <div className="sticky top-0 left-0 h-screen w-full overflow-hidden flex items-center justify-center pointer-events-none">
        {/* Fullscreen High-DPI Canvas with zero letterboxing */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none block"
        />

        {/* --- SCROLL-SYNCHRONIZED STORYTELLING OVERLAYS --- */}

        {/* OVERLAY 1: Hero Intro (0% - 22%) */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="absolute inset-0 pointer-events-none flex flex-col items-center justify-between py-12 sm:py-16 md:py-20 px-4 sm:px-6 text-center"
        >
          <div className="mt-10 sm:mt-12 md:mt-14 space-y-3 sm:space-y-4 max-w-[90vw] sm:max-w-xl md:max-w-4xl px-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-black/60 border border-white/10 text-[10px] sm:text-xs font-mono text-[#00d6ff] tracking-widest uppercase backdrop-blur-md">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#00d6ff]" />
              <span>Flagship Wireless Headphones</span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white/90 leading-tight">
              Sony WH-1000XM6
            </h1>

            <p className="text-lg sm:text-2xl md:text-3xl font-light text-gradient-cyan tracking-wide">
              Silence, perfected.
            </p>

            <p className="text-xs sm:text-sm md:text-base text-white/70 max-w-lg mx-auto font-normal leading-relaxed">
              Engineered with custom carbon composite drivers and dual HD processors to deliver pure audio clarity and adaptive noise cancellation.
            </p>

            <div className="pt-2 pointer-events-auto">
              <button
                onClick={triggerCtaConfetti}
                className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#0050ff] to-[#00d6ff] text-white font-semibold text-xs sm:text-sm hover:shadow-xl hover:shadow-[#0050ff]/40 transition-all duration-300 active:scale-95 inline-flex items-center space-x-2"
              >
                <span>Pre-order XM6</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>

          {/* Scroll Prompt */}
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center space-y-1.5 text-white/50 text-[10px] sm:text-[11px] tracking-widest uppercase font-mono pb-2 sm:pb-4"
          >
            <span>Scroll to Explore</span>
            <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00d6ff]" />
          </motion.div>
        </motion.div>

        {/* OVERLAY 2: Acoustic Engineering (22% - 47%) */}
        <motion.div
          id="engineering"
          style={{ opacity: acousticOpacity, x: acousticX }}
          className="absolute inset-0 pointer-events-none flex items-center justify-center md:justify-start px-4 sm:px-8 md:px-16 lg:px-24 max-w-7xl mx-auto"
        >
          <div className="w-full max-w-[88vw] sm:max-w-md lg:max-w-lg space-y-3 sm:space-y-4 pointer-events-auto bg-black/45 backdrop-blur-md border border-white/10 p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl shadow-2xl shadow-black/80">
            <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-mono text-[#00d6ff] tracking-wider uppercase">
              <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00d6ff]" />
              <span>Acoustic Engineering</span>
            </div>

            <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-white tracking-tight leading-snug">
              Precision-Engineered Acoustic Chambers
            </h2>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              Custom 30mm carbon fiber driver units featuring soft TPU edges deliver unmatched high-frequency response, deep resonance, and zero harmonic distortion.
            </p>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-1 sm:pt-2">
              <div className="p-2.5 sm:p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[9px] sm:text-[10px] text-white/50 block font-mono">DRIVER UNIT</span>
                <span className="text-[11px] sm:text-xs font-semibold text-white">30mm Carbon Diaphragm</span>
              </div>
              <div className="p-2.5 sm:p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[9px] sm:text-[10px] text-white/50 block font-mono">AIRFLOW CONTROL</span>
                <span className="text-[11px] sm:text-xs font-semibold text-[#00d6ff]">Aero-Tuned Duct</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* OVERLAY 3: Adaptive ANC (48% - 75%) */}
        <motion.div
          id="anc"
          style={{ opacity: ancOpacity, x: ancX }}
          className="absolute inset-0 pointer-events-none flex items-center justify-center md:justify-end px-4 sm:px-8 md:px-16 lg:px-24 max-w-7xl mx-auto"
        >
          <div className="w-full max-w-[88vw] sm:max-w-md lg:max-w-lg space-y-3 sm:space-y-4 pointer-events-auto bg-black/45 backdrop-blur-md border border-white/10 p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl shadow-2xl shadow-black/80 text-left md:text-right">
            <div className="flex items-center justify-start md:justify-end space-x-2 text-[11px] sm:text-xs font-mono text-[#00d6ff] tracking-wider uppercase">
              <span>HD Processor QN2 & Integrated V2</span>
              <Cpu className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00d6ff]" />
            </div>

            <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-white tracking-tight leading-snug">
              Real-Time Adaptive ANC
            </h2>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              12 multi-directional beamforming microphones capture environmental frequencies 40,000 times per second. Dual low-latency processors dynamically cancel noise across all environments.
            </p>

            <div className="space-y-1.5 sm:space-y-2 pt-1 text-xs font-medium text-white/80">
              <div className="flex items-center justify-start md:justify-end space-x-2">
                <span>12 Microphones Sampling Array</span>
                <Mic className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00d6ff]" />
              </div>
              <div className="flex items-center justify-start md:justify-end space-x-2">
                <span>Auto NC Optimizer System</span>
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0050ff]" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* OVERLAY 4: Honest Specs & Pre-order CTA (76% - 100%) */}
        <motion.div
          style={{ opacity: specsOpacity, y: specsY, scale: specsScale }}
          className="absolute inset-0 pointer-events-none flex flex-col items-center justify-end pb-10 sm:pb-14 md:pb-20 px-4 sm:px-6 text-center"
        >
          <div className="max-w-[90vw] sm:max-w-lg md:max-w-2xl space-y-4 sm:space-y-5 pointer-events-auto bg-black/50 backdrop-blur-lg p-5 sm:p-7 md:p-8 rounded-2xl sm:rounded-3xl border border-[#0050ff]/30 shadow-2xl shadow-[#0050ff]/15">
            <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              Authentic Engineering. <br />
              <span className="text-gradient-cyan">Unrivaled Performance.</span>
            </h2>

            <div className="grid grid-cols-3 gap-2 sm:gap-3.5 py-1 sm:py-2">
              <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 text-center">
                <Battery className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00d6ff] mx-auto mb-1" />
                <span className="text-xs sm:text-base md:text-lg font-bold text-white block">40 Hours</span>
                <span className="text-[9px] sm:text-[10px] text-white/50 block font-mono">Battery Life</span>
              </div>
              <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 text-center">
                <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0050ff] mx-auto mb-1" />
                <span className="text-xs sm:text-base md:text-lg font-bold text-white block">248g</span>
                <span className="text-[9px] sm:text-[10px] text-white/50 block font-mono">Chassis Weight</span>
              </div>
              <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 text-center">
                <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00d6ff] mx-auto mb-1" />
                <span className="text-xs sm:text-base md:text-lg font-bold text-white block">LDAC 990k</span>
                <span className="text-[9px] sm:text-[10px] text-white/50 block font-mono">Hi-Res Audio</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              Sony WH-1000XM6. Precision crafted for audiophiles and professionals demanding absolute focus.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 pt-1">
              <button
                onClick={triggerCtaConfetti}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#0050ff] to-[#00d6ff] text-white font-semibold text-xs sm:text-sm hover:shadow-xl hover:shadow-[#0050ff]/50 transition-all duration-300 active:scale-95 flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>Pre-order XM6</span>
              </button>

              <a
                href="#specs"
                className="w-full sm:w-auto px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-white font-medium text-xs sm:text-sm border border-white/10 transition-colors flex items-center justify-center space-x-2 pointer-events-auto"
              >
                <span>Full Technical Datasheet</span>
                <ArrowRight className="w-3.5 h-3.5 text-white/60" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
