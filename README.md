# 🎧 Sony WH-1000XM6 — Interactive Scrollytelling Experience

<div align="center">

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Canvas API](https://img.shields.io/badge/Canvas_API-2D_Context-FF6F00?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
[![Lucide](https://img.shields.io/badge/Lucide_Icons-CDN-F56565?style=for-the-badge&logo=feather&logoColor=white)](https://lucide.dev/)

<br />

### 🌐 Live Deployment
**[🔗 Experience Sony WH-1000XM6 Live ↗](https://sony-headphone-iota.vercel.app/)**

[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://sony-headphone-iota.vercel.app/)

---

</div>

A premier, full-bleed interactive scrollytelling web experience built for the **Sony WH-1000XM6 Flagship Wireless Noise-Cancelling Headphones**. Featuring a 240-frame 60fps hardware-accelerated canvas engine, real-time audio waveform visualizer, responsive mobile-hardened UI, and authentic engineering specifications — crafted purely with **HTML5**, **CSS3**, and **Vanilla JavaScript** with zero build step required.

---

## ✨ Key Features

### 1. 🎞️ 60fps Full-Bleed Scrollytelling Engine
- **Deterministic Scroll Scrubbing:** Hardware-accelerated 240-frame sequence rendered onto an HTML5 `<canvas>` synced directly to viewport scroll progress.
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
| **Markup** | **HTML5** | Semantic structure, SEO meta tags, OpenGraph data |
| **Styling** | **Vanilla CSS3** | Custom properties, dark Apple/Sony palette, glassmorphism, responsive grid |
| **Logic & Scripting** | **JavaScript (ES6+)** | Frame interpolation, scroll tracking, wave oscilloscope, modal logic |
| **Graphics** | **HTML5 2D Canvas API** | High-performance frame rendering, audio waveform visualizer |
| **Icons** | **Lucide Icons** | Minimalist vector SVG icons loaded via CDN |
| **Effects** | **Canvas-Confetti** | Interactive celebratory particle physics engine |

---

## 📂 Project Structure

```
├── index.html               # Main semantic HTML5 document & UI structure
├── styles.css               # Vanilla CSS design system, dark mode & glassmorphism
├── app.js                   # Pure JavaScript scrollytelling engine & interactive logic
├── public/
│   ├── FinalFrame/          # 240 high-definition sequence frames
│   └── sequence/            # Sequence frame backup fallbacks
└── README.md                # Project documentation
```

---

## 🚀 How to Run

### Option 1: Direct Browser (Instant)
Double-click `index.html` or right-click `index.html` → **Open with** → Chrome / Edge / Firefox / Safari.

### Option 2: Local Static Server (Recommended)
Using Python:
```bash
python -m http.server 3000
```
Then open [http://localhost:3000](http://localhost:3000) in your browser.

Using Node / npx:
```bash
npx serve .
```

---

## 📄 License & Attribution

This project is built for technical showcase and creative portfolio purposes. Product designs, trademarks, and brand assets are property of **Sony Group Corporation**.
