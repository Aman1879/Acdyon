# 🎧 Sony WH-1000XM6 — Interactive Scrollytelling Experience

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.11-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

<br />

### 🌐 Live Deployment
**[🔗 Experience Sony WH-1000XM6 Live ↗](https://sony-headphone-iota.vercel.app/)**

[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://sony-headphone-iota.vercel.app/)

---

</div>

A premier, full-bleed interactive scrollytelling web experience built for the **Sony WH-1000XM6 Flagship Wireless Noise-Cancelling Headphones**. Featuring a 240-frame 60fps hardware-accelerated canvas engine, real-time audio waveform visualizer, responsive mobile-hardened UI, and authentic engineering specifications.

---

## ✨ Key Features

### 1. 🎞️ 60fps Full-Bleed Scrollytelling Engine
- **Deterministic Scroll Scrubbing:** Utilizes Framer Motion's `useScroll` mapped to a 240-frame sequence rendered onto an HTML5 `<canvas>`.
- **Dynamic Object-Cover Scaling:** Aspect-ratio-preserving cover math (`Math.max(hRatio, vRatio)`) fills 100% of the viewport edge-to-edge with zero letterboxing or black margins.
- **High-DPI Retina Crispness:** Multiplies canvas internal buffer dimensions by `window.devicePixelRatio` for 4K clarity.
- **Memory-Safe Preloading & Fallback Protection:** Preloads sequence frames on mount with outwards nearest-frame fallback so the canvas never draws a black or blank frame mid-scroll.
- **In-Memory Watermark Slicing:** Dynamic bottom 6% crop in memory eliminates source frame generator watermarks.

### 2. 🎛️ Real-Time Adaptive ANC Sound Lab Simulator
- Live dual-waveform visualizer (`<canvas>` 2D context) comparing ambient frequency noise (-38 dB suppression) against pure audio playback across **Jet Engine Cabin**, **City Subway**, and **Open Office** environments.
- Interactive master ANC toggle with real-time particle wave suppression feedback.

### 3. 📊 Technical Engineering Datasheet
- Interactive tabbed matrix showcasing genuine audio engineering specifications:
  - **Audio Engine:** 30mm Carbon Composite Driver with soft TPU edge, 4 Hz – 40,000 Hz Hi-Res audio, LDAC 990kbps.
  - **ANC & Neural Chips:** Dual Sony QN2 + Integrated V2 processors, 12 multi-directional beamforming microphones.
  - **Battery & Chassis:** 40-hour continuous playback with ANC ON, 3-min quick charge (3.5h playback), 248g lightweight chassis.

### 4. 🇮🇳 Priority Pre-Order Reservation Modal
- Customized for India with authentic Indian Rupee pricing (**₹34,990** incl. GST).
- Pan-India delivery city selection (*Delhi NCR, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, Pune, etc.*) and 6-digit PIN code validation.
- Free custom laser engraving personalizer with interactive celebratory particle confetti.

### 5. 🥚 Interactive Easter Egg
- Rapidly clicking the **"SONY"** logo 5 times in the navigation bar triggers a dual-cannon electric cyan confetti burst and activates engineering mode in the browser console.

---

## 🛠️ Technology Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | **Next.js 14** (App Router) | Server-side rendering, routing, static optimization |
| **Language** | **TypeScript 5.6** | Strict type safety, interface contracts |
| **UI Library** | **React 18** | Component architecture & reactive hooks |
| **Styling** | **Tailwind CSS 3.4** | Utility-first CSS, dark aesthetic, glassmorphism |
| **Animations** | **Framer Motion 11** | Scroll-driven transforms (`useScroll`, `useTransform`) |
| **Graphics** | **HTML5 2D Canvas API** | High-performance frame rendering, audio visualizer |
| **Icons** | **Lucide React** | Clean, minimalist SVG icons |
| **Effects** | **Canvas-Confetti** | Interactive confetti particle simulations |
| **Post-Processing** | **PostCSS & Autoprefixer** | Vendor prefixing & modern CSS pipeline |

---

## 📂 Project Structure

```
├── app/
│   ├── globals.css          # Core design tokens, dark theme, custom utilities
│   ├── layout.tsx           # SEO metadata, font loading, dark root layout
│   └── page.tsx             # Master view orchestrating components
├── components/
│   ├── AncSimulator.tsx     # Interactive real-time ANC waveform sound lab
│   ├── Footer.tsx           # Sony India corporate footer & regional links
│   ├── Navbar.tsx           # Apple-style glassmorphic header with Easter egg
│   ├── PreOrderModal.tsx    # Priority reservation modal (INR pricing & cities)
│   ├── ScrollyCanvas.tsx    # Full-bleed 240-frame scrollytelling canvas engine
│   └── TechSpecs.tsx        # Engineering specifications matrix
├── public/
│   └── sequence/            # 240 high-definition sequence frames
├── DECISIONS.md             # Technical architecture & design rationale
├── tailwind.config.ts       # Custom color palette & keyframe definitions
└── tsconfig.json            # TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.17+ or 20.x+
- npm, yarn, or pnpm

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Aman1879/SONY-Headphone.git
   cd SONY-Headphone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📜 Build & Production

To create a production-ready build:

```bash
npm run build
npm run start
```

---

## 📄 License & Attribution

This project is built for technical showcase and creative portfolio purposes. Product designs, trademarks, and brand assets are property of **Sony Group Corporation**.
