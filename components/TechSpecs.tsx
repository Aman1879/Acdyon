"use client";

import React, { useState } from "react";
import { Cpu, Battery, Wifi, Headphones, Zap, Shield, Sparkles, SlidersHorizontal } from "lucide-react";

interface SpecCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  specs: { label: string; value: string; detail: string }[];
}

const CATEGORIES: SpecCategory[] = [
  {
    id: "audio",
    name: "Audio Engine",
    icon: <Headphones className="w-4 h-4" />,
    specs: [
      { label: "Driver Unit", value: "30mm Precision Dome", detail: "Carbon Fiber composite diaphragm with soft TPU edge." },
      { label: "Frequency Response", value: "4 Hz – 40,000 Hz", detail: "Full audiophile spectrum certified for High-Res Wireless." },
      { label: "Audio Codecs", value: "LDAC, AAC, SBC, LC3", detail: "Includes Sony DSEE Ultimate AI upscaling engine." },
      { label: "Magnet Type", value: "High-Flux Neodymium", detail: "Ultra-dense magnetic motor for distortion-free transients." },
    ],
  },
  {
    id: "anc",
    name: "ANC & Processing",
    icon: <Cpu className="w-4 h-4" />,
    specs: [
      { label: "Processor Dual-Chip", value: "Sony QN2 + Integrated V2", detail: "Custom dual-core neural processing architecture." },
      { label: "Microphone Array", value: "12 Beamforming Mics", detail: "6 mics per earcup for atmospheric pressure and wind cancellation." },
      { label: "Adaptive ANC", value: "Auto NC Optimizer", detail: "Automatically adjusts to wearing condition and barometric pressure." },
      { label: "Ambient Sound", value: "20 Level Adjustment", detail: "Voice Passthrough & Speak-to-Chat auto pause." },
    ],
  },
  {
    id: "battery",
    name: "Battery & Charging",
    icon: <Battery className="w-4 h-4" />,
    specs: [
      { label: "Battery Life (ANC ON)", value: "40 Hours Continuous", detail: "Up to 50 hours with Noise Cancelling disabled." },
      { label: "Quick Charge", value: "3 Mins = 3.5 Hours", detail: "USB Power Delivery (USB-PD) rapid charging." },
      { label: "Charge Connector", value: "USB Type-C", detail: "Includes 1.2m OFC audio cable for wired listening." },
      { label: "Standby Time", value: "Up to 200 Hours", detail: "Smart wearing sensors auto pause to conserve energy." },
    ],
  },
  {
    id: "connectivity",
    name: "Connectivity",
    icon: <Wifi className="w-4 h-4" />,
    specs: [
      { label: "Bluetooth Version", value: "Bluetooth® 5.4", detail: "Ultra-low latency audio transmission." },
      { label: "Multipoint Connection", value: "Dual Device Sync", detail: "Seamlessly switch between phone and laptop." },
      { label: "Effective Range", value: "Approx. 15m (50ft)", detail: "Line of sight connection with robust anti-interference." },
      { label: "Fast Pair / Swift Pair", value: "Android & Windows", detail: "One-tap instant pairing with Google and Microsoft devices." },
    ],
  },
];

export default function TechSpecs() {
  const [activeTab, setActiveTab] = useState<string>("audio");

  const currentCat = CATEGORIES.find((c) => c.id === activeTab) || CATEGORIES[0];

  return (
    <section id="specs" className="py-32 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-xs font-mono">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#00d6ff]" />
            <span>Engineering Datasheet</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
            Technical Specifications
          </h2>

          <p className="text-base text-white/60">
            Every millimeter of the WH-1000XM6 is engineered for unmatched acoustic perfection and all-day ergonomic balance.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-full bg-[#0a0a0c] border border-white/10 overflow-x-auto max-w-full no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center space-x-2 px-5 py-3 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap ${
                  activeTab === cat.id
                    ? "bg-[#0050ff] text-white shadow-lg shadow-[#0050ff]/30"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat.icon}
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentCat.specs.map((spec, idx) => (
            <div
              key={idx}
              className="glass-panel glass-panel-hover p-8 rounded-3xl border border-white/10 space-y-3 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-6 text-white/5 group-hover:text-[#0050ff]/20 transition-colors">
                <Sparkles className="w-12 h-12" />
              </div>

              <span className="text-xs text-[#00d6ff] font-mono tracking-wider uppercase block">
                {spec.label}
              </span>

              <h3 className="text-2xl font-bold text-white tracking-tight">
                {spec.value}
              </h3>

              <p className="text-sm text-white/60 leading-relaxed">
                {spec.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Highlights Banner */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-[#0a0a0c] via-[#0d0e14] to-[#0a0a0c] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-2xl bg-[#0050ff]/20 text-[#00d6ff]">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Ultra-light 245g Design</h4>
              <p className="text-xs text-white/60">Soft-fit synthetic leather ear cushions with zero pressure points.</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-xs font-mono text-white/70">
            <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">Made in Japan</span>
            <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">Eco Packaging</span>
          </div>
        </div>
      </div>
    </section>
  );
}
