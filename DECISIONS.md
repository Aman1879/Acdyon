# DECISIONS.md

**Track:** Part 2 — The Premium Home Page (Sony WH-1000XM6 Showcase)

---

### 1. Why this approach over the obvious alternative?

I evaluated two ways to build this: a real-time 3D model using Three.js / WebGL, versus an image-sequence frame-scrubber rendered on an HTML5 `<canvas>`. 

I rejected real-time 3D for a few practical reasons:
* High-poly 3D hardware models with realistic lighting, textures, and exploded parts are heavy to download and notoriously laggy on mobile GPUs. 
* Shader compilation often causes stutter on initial scroll, and getting realistic materials (like matte plastic and faux leather) to render consistently across different browsers is unreliable under tight deadlines.

Instead, I went with an HTML5 Canvas sequence driven by pure Vanilla JavaScript scroll calculations and `requestAnimationFrame` lerp interpolation. Pre-rendered studio frames let me deliver photorealistic rim lighting, exact material textures, and deterministic 60fps scrubbing across both a 390px phone and a wide desktop monitor without burning battery or dropping frames.

---

### 2. Trade-offs made under the time limit & my 1-week plan

* **The Trade-off I Made:** To ensure zero stutter while scrolling, I preloaded the entire frame array directly into browser memory on mount. The trade-off is an upfront asset payload before the animation starts.
* **What I'd Build with a Full Week:**
  1. **Dynamic Stream Caching:** Set up a Web Worker / Service Worker pipeline to stream WebP frames in chunks based on scroll velocity, cutting initial load weight to ~1.5MB.
  2. **Interactive 360° Orbit:** Add mouse/touch dragging at exploded checkpoints so users can pause the scroll and manually rotate floating drivers and circuit boards.
  3. **Real-time Spatial Audio Simulator:** Integrate the Web Audio API to let users toggle between raw background noise and active noise cancellation in real time.

---

### 3. Where I used AI tools, and what I personally verified & fixed

I used AI tools to generate the source explosion imagery/video transition and to draft the initial UI structure and boilerplate. However, the raw AI output had several critical issues that I had to manually debug, rewrite, and verify:

* **Fixed Retina / High-DPI Blurriness:** The initial canvas setup looked blurry on my laptop screen. I rewrote the buffer logic using `window.devicePixelRatio` and enabled high-quality smoothing context so the renders stayed crisp on 2K/4K displays.
* **Dynamic Full-Bleed Scaling Math:** AI originally hardcoded standard `object-contain` dimensions, leaving black borders on wider laptop screens. I calculated dynamic `Math.max(hRatio, vRatio)` coverage inside `ctx.drawImage` to make the image fill the screen edge-to-edge without warping aspect ratios.
* **Fixed the Sticky Stacking Bug:** Scrolling initially broke because the canvas unpinned halfway down the page and left a black screen. I restructured the parent scroll container (`500vh`) and nested child (`sticky top-0 h-screen`), and separated `pointer-events-none` on the canvas from `pointer-events-auto` on overlay cards so interactive buttons stayed clickable.
* **Audited Copy for Honesty:** I stripped out hallucinated 5-star ratings, fake customer reviews, and invented logos. I replaced them with honest engineering copy focused on specs (30mm diaphragms, dual QN2 chips, 40h battery, 248g chassis).
* **Easter Egg:** Built a small multi-click trigger on the navbar Sony logo that fires electric cyan confetti using `canvas-confetti`.