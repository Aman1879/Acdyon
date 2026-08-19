"use client";

import React from "react";
import { ArrowUp, Headphones, Globe } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#030304] border-t border-white/10 text-white/60 py-20 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-white/10">
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <span className="text-2xl font-extrabold text-white tracking-tight">SONY</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-white/80 font-mono">
                AUDIO DIVISION
              </span>
            </div>
            <p className="text-xs text-white/50 max-w-sm">
              Sony India Pvt. Ltd. © 2026. All rights reserved. Registered trademark of Sony Group Corporation.
            </p>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-xs font-semibold text-white border border-white/10 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#00d6ff]" />
          </button>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
          <div className="space-y-4">
            <h5 className="font-semibold text-white uppercase tracking-wider font-mono">Product</h5>
            <ul className="space-y-2.5">
              <li><a href="#overview" className="hover:text-white transition-colors">Overview</a></li>
              <li><a href="#engineering" className="hover:text-white transition-colors">Architecture</a></li>
              <li><a href="#anc" className="hover:text-white transition-colors">Noise Cancelling</a></li>
              <li><a href="#simulator" className="hover:text-white transition-colors">Interactive Demo</a></li>
              <li><a href="#specs" className="hover:text-white transition-colors">Technical Specs</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-semibold text-white uppercase tracking-wider font-mono">Support</h5>
            <ul className="space-y-2.5">
              <li><a href="#" className="hover:text-white transition-colors">Product Manuals</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Firmware Updates</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Warranty & Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Headphones Connect App</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-semibold text-white uppercase tracking-wider font-mono">Corporate</h5>
            <ul className="space-y-2.5">
              <li><a href="#" className="hover:text-white transition-colors">Sony Design Philosophy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Environmental Road to Zero</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press Releases</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Investor Relations</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-semibold text-white uppercase tracking-wider font-mono">Region</h5>
            <div className="flex items-center space-x-2 text-white/80 bg-white/5 p-3 rounded-2xl border border-white/10">
              <Globe className="w-4 h-4 text-[#00d6ff]" />
              <span>India / English (INR)</span>
            </div>
            <p className="text-[11px] text-white/40 leading-relaxed">
              Sony India Pvt. Ltd. • Official Warranty & Free All-India Express Shipping.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
