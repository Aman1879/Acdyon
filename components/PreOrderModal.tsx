"use client";

import React, { useState } from "react";
import { X, Check, Sparkles, ShieldCheck, Truck, RotateCcw, MapPin } from "lucide-react";
import confetti from "canvas-confetti";

interface PreOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ColorVariant {
  id: string;
  name: string;
  hex: string;
  tag: string;
}

const VARIANTS: ColorVariant[] = [
  { id: "black", name: "Matte Black", hex: "#18181b", tag: "Signature Flagship" },
  { id: "silver", name: "Platinum Silver", hex: "#e4e4e7", tag: "Limited Edition" },
  { id: "navy", name: "Midnight Navy", hex: "#1e293b", tag: "Studio Special" },
];

const MAJOR_INDIAN_CITIES = [
  "New Delhi / NCR",
  "Mumbai, Maharashtra",
  "Bengaluru, Karnataka",
  "Hyderabad, Telangana",
  "Chennai, Tamil Nadu",
  "Kolkata, West Bengal",
  "Pune, Maharashtra",
  "Ahmedabad, Gujarat",
  "Jaipur, Rajasthan",
  "Other Location in India",
];

export default function PreOrderModal({ isOpen, onClose }: PreOrderModalProps) {
  const [selectedColor, setSelectedColor] = useState<ColorVariant>(VARIANTS[0]);
  const [selectedCity, setSelectedCity] = useState<string>(MAJOR_INDIAN_CITIES[0]);
  const [pincode, setPincode] = useState<string>("");
  const [engraving, setEngraving] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.5 },
      colors: ["#0050ff", "#00d6ff", "#ffffff", "#ff9933", "#138808"],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-[#09090b] border border-white/10 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl shadow-black overflow-y-auto max-h-[92vh] no-scrollbar">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div className="space-y-6 sm:space-y-7">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0050ff]/20 text-[#00d6ff] text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Sony India Priority Pre-Order Reservation</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Reserve Sony WH-1000XM6
              </h3>
              <p className="text-xs sm:text-sm text-white/60">
                Be among the first in India to experience next-generation flagship noise cancellation. Includes complimentary express courier dispatch across all Indian PIN codes.
              </p>
            </div>

            {/* Color Finish Selection */}
            <div className="space-y-2.5">
              <label className="text-xs font-mono text-white/70 uppercase tracking-wider block">
                Select Finish: <span className="text-white font-bold">{selectedColor.name}</span>
              </label>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                {VARIANTS.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedColor(v)}
                    className={`p-3 sm:p-4 rounded-2xl border flex flex-col items-center space-y-1.5 sm:space-y-2 transition-all ${
                      selectedColor.id === v.id
                        ? "bg-white/10 border-[#00d6ff] shadow-lg shadow-[#0050ff]/20"
                        : "bg-white/5 border-white/10 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <span
                      className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-white/20 shadow-inner"
                      style={{ backgroundColor: v.hex }}
                    />
                    <span className="text-[11px] sm:text-xs font-semibold text-white">{v.name}</span>
                    <span className="text-[9px] sm:text-[10px] text-white/50">{v.tag}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Delivery Location & Pincode (India) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-white/70 uppercase tracking-wider flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#00d6ff]" />
                  <span>Delivery Region (India)</span>
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-[#0050ff] transition-colors"
                >
                  {MAJOR_INDIAN_CITIES.map((city) => (
                    <option key={city} value={city} className="bg-[#09090b] text-white">
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-white/70 uppercase tracking-wider block">
                  Delivery PIN Code
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                  placeholder="e.g. 110001 / 400001 / 560001"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 text-xs sm:text-sm focus:outline-none focus:border-[#0050ff] transition-colors font-mono"
                />
              </div>
            </div>

            {/* Optional Free Laser Engraving */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-white/70 uppercase tracking-wider flex justify-between">
                <span>Free Custom Laser Engraving (Optional)</span>
                <span className="text-[#00d6ff]">Complimentary</span>
              </label>
              <input
                type="text"
                maxLength={18}
                value={engraving}
                onChange={(e) => setEngraving(e.target.value)}
                placeholder="e.g. AARAV • STUDIO 01"
                className="w-full px-4 py-2.5 sm:py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 text-xs sm:text-sm focus:outline-none focus:border-[#0050ff] transition-colors"
              />
            </div>

            {/* Order Perks - India Specific */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 text-[10px] sm:text-[11px] text-white/70 pt-2 border-t border-white/10">
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00d6ff] shrink-0" />
                <span>Free Express Delivery in India</span>
              </div>
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0050ff] shrink-0" />
                <span>30-Day Hassle-Free Trial</span>
              </div>
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                <span>2-Year Sony India Warranty</span>
              </div>
            </div>

            {/* Price in Indian Rupees (INR) & Submit Button */}
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-3 border-t border-white/10">
              <div>
                <span className="text-[10px] sm:text-xs text-white/50 font-mono block">
                  SPECIAL INTRODUCTORY PRICE (INCL. GST)
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white">₹34,990</span>
                  <span className="text-xs text-white/40 line-through">₹39,990</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-[#0050ff] to-[#00d6ff] text-white font-bold text-xs sm:text-sm hover:shadow-xl hover:shadow-[#0050ff]/40 transition-all active:scale-95 flex items-center justify-center space-x-2"
              >
                <Check className="w-4 h-4" />
                <span>Confirm India Reservation</span>
              </button>
            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-10 space-y-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0050ff]/20 text-[#00d6ff] mx-auto flex items-center justify-center border border-[#00d6ff]/40">
              <Check className="w-8 h-8 sm:w-10 sm:h-10 animate-bounce" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Reservation Confirmed!
            </h3>

            <p className="text-xs sm:text-base text-white/70 max-w-md mx-auto leading-relaxed">
              Your Sony WH-1000XM6 in <span className="text-white font-bold">{selectedColor.name}</span> has been successfully reserved for <span className="text-[#00d6ff] font-semibold">{selectedCity}</span> {pincode ? `(${pincode})` : ""}. Priority dispatch tracking will be shared via email and SMS.
            </p>

            <div className="inline-block px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/80">
              Total Amount: <span className="text-white font-bold">₹34,990</span> (Payment upon dispatch / Zero-Cost EMI available)
            </div>

            {engraving && (
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 max-w-xs mx-auto text-xs font-mono text-[#00d6ff]">
                LASER ENGRAVING: &quot;{engraving}&quot;
              </div>
            )}

            <div>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
