"use client";

import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, ShieldCheck, Radio, Play, Pause, Activity } from "lucide-react";

interface Environment {
  id: string;
  name: string;
  decibel: string;
  description: string;
}

const ENVIRONMENTS: Environment[] = [
  {
    id: "airplane",
    name: "Jet Engine Cabin",
    decibel: "85 dB",
    description: "Low-frequency turbine hum & continuous cabin roar.",
  },
  {
    id: "subway",
    name: "City Subway",
    decibel: "92 dB",
    description: "High-decibel rail friction & sudden mechanical noise.",
  },
  {
    id: "office",
    name: "Open Office",
    decibel: "68 dB",
    description: "Chatter, keyboard clicks & air conditioning.",
  },
];

export default function AncSimulator() {
  const [ancEnabled, setAncEnabled] = useState(true);
  const [activeEnv, setActiveEnv] = useState<Environment>(ENVIRONMENTS[0]);
  const [isPlaying, setIsPlaying] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let phase = 0;

    const renderWave = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.max(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const width = rect.width;
      const height = rect.height;

      // Center baseline
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      if (isPlaying) {
        phase += 0.04;

        // Draw Ambient Noise Waveform
        ctx.beginPath();
        ctx.strokeStyle = ancEnabled ? "rgba(239, 68, 68, 0.25)" : "rgba(239, 68, 68, 0.85)";
        ctx.lineWidth = ancEnabled ? 1 : 2.5;

        for (let x = 0; x < width; x += 3) {
          const normX = x / width;
          const ampMult = ancEnabled ? 0.07 : 0.42;
          const y =
            height / 2 +
            Math.sin(normX * 14 + phase) * 22 * ampMult +
            Math.cos(normX * 28 - phase * 1.4) * 14 * ampMult;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Draw Pure Audio Output Waveform (Cyan)
        ctx.beginPath();
        ctx.strokeStyle = "#00d6ff";
        ctx.lineWidth = 2.5;

        for (let x = 0; x < width; x += 3) {
          const normX = x / width;
          const musicAmp = 0.38;
          const y =
            height / 2 +
            Math.sin(normX * 8 + phase * 2) * 38 * musicAmp +
            Math.sin(normX * 18 + phase * 0.9) * 16 * musicAmp;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      ctx.restore();
      animId = requestAnimationFrame(renderWave);
    };

    function shadowLine(context: CanvasRenderingContext2D, color: string) {
      context.shadowColor = color;
      context.shadowBlur = 8;
      return 2;
    }

    renderWave();

    return () => cancelAnimationFrame(animId);
  }, [ancEnabled, activeEnv, isPlaying]);

  return (
    <section id="simulator" className="py-24 md:py-36 bg-[#050505] relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#0050ff]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#0050ff]/20 text-[#00d6ff] text-xs font-mono">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>Interactive Sound Lab</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Hear the power of <br />
            <span className="text-gradient-cyan">QN2 Noise Cancellation</span>
          </h2>

          <p className="text-xs sm:text-base text-white/60">
            Compare live ambient noise suppression in real-time. Toggle ANC to experience how 12 micro-sensors eliminate background distraction.
          </p>
        </div>

        {/* Interactive Box */}
        <div className="glass-panel p-6 sm:p-10 md:p-12 rounded-3xl border border-white/10 shadow-2xl space-y-8">
          {/* Top Control Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/10 pb-8">
            {/* Environment Tabs */}
            <div className="flex items-center space-x-2.5 w-full md:w-auto overflow-x-auto no-scrollbar">
              {ENVIRONMENTS.map((env) => (
                <button
                  key={env.id}
                  onClick={() => setActiveEnv(env)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-semibold transition-all duration-300 whitespace-nowrap flex items-center space-x-2 ${
                    activeEnv.id === env.id
                      ? "bg-[#0050ff] text-white shadow-lg shadow-[#0050ff]/40"
                      : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{env.name}</span>
                  <span className="opacity-60 text-[10px] font-mono">{env.decibel}</span>
                </button>
              ))}
            </div>

            {/* Master ANC Toggle */}
            <div className="flex items-center space-x-4">
              <span className="text-xs font-mono text-white/70 uppercase tracking-wider">
                Noise Cancellation:
              </span>
              <button
                onClick={() => setAncEnabled(!ancEnabled)}
                className={`relative inline-flex h-10 w-24 items-center rounded-full p-1 transition-colors duration-300 ${
                  ancEnabled ? "bg-[#0050ff]" : "bg-white/10"
                }`}
              >
                <span
                  className={`inline-block h-8 w-8 transform rounded-full bg-white transition-transform duration-300 flex items-center justify-center ${
                    ancEnabled ? "translate-x-14 text-[#0050ff]" : "translate-x-0 text-neutral-800"
                  }`}
                >
                  {ancEnabled ? <ShieldCheck className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </span>
                <span className="absolute inset-0 flex items-center justify-between px-3 text-[10px] font-bold text-white uppercase pointer-events-none">
                  <span className={ancEnabled ? "opacity-0" : "opacity-100"}>OFF</span>
                  <span className={ancEnabled ? "opacity-100" : "opacity-0"}>ON</span>
                </span>
              </button>
            </div>
          </div>

          {/* Waveform Canvas */}
          <div className="relative h-48 sm:h-64 bg-[#070709] rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center">
            <canvas
              ref={canvasRef}
              className="w-full h-full object-cover"
            />

            {/* Overlay Badge */}
            <div className="absolute top-4 left-4 flex items-center space-x-3 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 text-xs">
              <span className={`w-2 h-2 rounded-full ${ancEnabled ? "bg-[#00d6ff] animate-ping" : "bg-red-500"}`} />
              <span className="font-mono text-white/80">
                {ancEnabled ? "ANC ACTIVE • 99.6% Noise Blocked" : "ANC PASSTHROUGH • Ambient Unfiltered"}
              </span>
            </div>

            {/* Play/Pause Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute bottom-4 right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[10px] text-white/50 font-mono">SUPPRESSION LEVEL</span>
              <p className="text-xl sm:text-2xl font-bold text-[#00d6ff]">
                {ancEnabled ? "-38 dB" : "0 dB"}
              </p>
              <p className="text-xs text-white/60">Low-frequency acoustic isolation</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[10px] text-white/50 font-mono">SAMPLING RATE</span>
              <p className="text-xl sm:text-2xl font-bold text-white">40,000 Hz</p>
              <p className="text-xs text-white/60">Real-time neural feedback</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[10px] text-white/50 font-mono">AUDIO PASS-THROUGH</span>
              <p className="text-xl sm:text-2xl font-bold text-white">Vocal Focus Mode</p>
              <p className="text-xs text-white/60">Beamforming voice isolation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
