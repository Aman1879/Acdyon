"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import AncSimulator from "@/components/AncSimulator";
import TechSpecs from "@/components/TechSpecs";
import PreOrderModal from "@/components/PreOrderModal";
import Footer from "@/components/Footer";

export default function Home() {
  const [isPreOrderOpen, setIsPreOrderOpen] = useState<boolean>(false);

  return (
    <main className="min-h-screen bg-[#050505] text-[#f5f5f7] relative w-full selection:bg-[#0050ff]/30 selection:text-white">
      {/* Apple-Style Responsive Glassmorphic Navbar */}
      <Navbar onOpenPreOrder={() => setIsPreOrderOpen(true)} />

      {/* Dynamic Full-Screen Canvas Engine & Scrollytelling Section */}
      <ScrollyCanvas onOpenPreOrder={() => setIsPreOrderOpen(true)} />

      {/* Real-time Adaptive ANC Visualizer & Interactive Simulator */}
      <AncSimulator />

      {/* Engineering Datasheet & Technical Specifications Matrix */}
      <TechSpecs />

      {/* Priority Reservation Customization Modal */}
      <PreOrderModal
        isOpen={isPreOrderOpen}
        onClose={() => setIsPreOrderOpen(false)}
      />

      {/* Sony Corporate Footer */}
      <Footer />
    </main>
  );
}
