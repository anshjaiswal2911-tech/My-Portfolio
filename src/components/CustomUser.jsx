import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label, [data-cursor], .cursor-pointer';
const TEXT_INPUT_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="submit"]):not([type="button"]):not([type="reset"]), textarea, select, [contenteditable="true"]';

const TRAIL_COLORS = [
  "34, 211, 238",   // cyan-400
  "52, 211, 153",   // emerald-400
  "168, 85, 247",   // purple-500
  "236, 72, 153",   // pink-500
  "251, 191, 36",   // amber-400
];

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);

  const canvasRef = useRef(null);
  const auraRef = useRef(null);
  const reticleRef = useRef(null);
  const coreRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.documentElement.classList.toggle("has-custom-cursor", active);
    };

    updateEnabled();
    finePointer.addEventListener("change", updateEnabled);
    reducedMotion.addEventListener("change", updateEnabled);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      finePointer.removeEventListener("change", updateEnabled);
      reducedMotion.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const auraEl = auraRef.current;
    const reticleEl = reticleRef.current;
    const coreEl = coreRef.current;
    const labelEl = labelRef.current;

    if (!canvas || !ctx || !auraEl || !reticleEl || !coreEl || !labelEl) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    const mouse = { x: -200, y: -200, visible: false };
    const ring = { x: -200, y: -200 };
    const aura = { x: -200, y: -200 };
    let lastSpawn = { x: -200, y: -200 };

    let mode = "default"; // "default" | "interactive" | "text"
    let isPressed = false;
    let cursorLabel = "";
    let rafId = null;
    let lastTime = performance.now();

    const particles = [];
    const ripples = [];

    const applyVisualState = () => {
      const opacity = mouse.visible ? "1" : "0";
      coreEl.style.opacity = opacity;
      auraEl.style.opacity = mouse.visible ? (mode === "interactive" ? "0.9" : "0.55") : "0";
      reticleEl.style.opacity = mouse.visible && mode !== "text" ? "1" : "0";

      coreEl.dataset.mode = mode;
      coreEl.dataset.pressed = isPressed ? "true" : "false";
      reticleEl.dataset.mode = mode;
      reticleEl.dataset.pressed = isPressed ? "true" : "false";

      if (cursorLabel && mouse.visible) {
        labelEl.textContent = cursorLabel;
        labelEl.style.opacity = "1";
      } else {
        labelEl.style.opacity = "0";
      }
    };

    const spawnParticles = (x, y, vx, vy, count = 2) => {
      for (let i = 0; i < count; i++) {
        if (particles.length > 55) particles.shift();
        const color = TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)];
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: vx * 0.08 + (Math.random() - 0.5) * 0.9,
          vy: vy * 0.08 + (Math.random() - 0.5) * 0.9 - 0.15,
          size: 1.2 + Math.random() * 2.1,
          life: 1,
          decay: 0.025 + Math.random() * 0.02,
          color,
        });
      }
    };

    const spawnRipple = (x, y) => {
      ripples.push({
        x,
        y,
        radius: 6,
        maxRadius: mode === "interactive" ? 44 : 32,
        life: 1,
        color: mode === "interactive" ? "236, 72, 153" : "34, 211, 238",
      });
    };

    const detectTargetState = (target) => {
      if (!(target instanceof Element)) {
        mode = "default";
        cursorLabel = "";
        return;
      }

      const customLabelEl = target.closest("[data-cursor]");
      const explicitLabel = customLabelEl?.getAttribute("data-cursor") || "";

      if (target.closest(TEXT_INPUT_SELECTOR)) {
        mode = "text";
        cursorLabel = "";
      } else if (target.closest(INTERACTIVE_SELECTOR)) {
        mode = "interactive";
        cursorLabel = explicitLabel;
      } else {
        mode = "default";
        cursorLabel = "";
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
      }
    };

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 16.667, 2.5);
      lastTime = now;

      const ringLerp = 1 - Math.pow(1 - 0.22, dt);
      const auraLerp = 1 - Math.pow(1 - 0.1, dt);

      ring.x += (mouse.x - ring.x) * ringLerp;
      ring.y += (mouse.y - ring.y) * ringLerp;
      aura.x += (mouse.x - aura.x) * auraLerp;
      aura.y += (mouse.y - aura.y) * auraLerp;

      coreEl.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      reticleEl.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      auraEl.style.transform = `translate3d(${aura.x}px, ${aura.y}px, 0) translate(-50%, -50%)`;
      labelEl.style.transform = `translate3d(${ring.x + 26}px, ${ring.y - 26}px, 0)`;

      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= p.decay * dt;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.life * 0.8})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(${p.color}, 0.7)`;
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.18 * dt;
        r.life -= 0.045 * dt;

        if (r.life <= 0) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r.color}, ${r.life * 0.75})`;
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgba(${r.color}, 0.5)`;
        ctx.stroke();
      }

      ctx.shadowBlur = 0;

      const settled =
        Math.abs(mouse.x - ring.x) < 0.15 &&
        Math.abs(mouse.y - ring.y) < 0.15 &&
        Math.abs(mouse.x - aura.x) < 0.3 &&
        Math.abs(mouse.y - aura.y) < 0.3 &&
        particles.length === 0 &&
        ripples.length === 0;

      if (settled) {
        rafId = null;
      } else {
        rafId = requestAnimationFrame(render);
      }
    };

    const onMouseMove = (e) => {
      const firstMove = !mouse.visible;
      const vx = e.clientX - mouse.x;
      const vy = e.clientY - mouse.y;

      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.visible = true;

      if (firstMove) {
        ring.x = mouse.x;
        ring.y = mouse.y;
        aura.x = mouse.x;
        aura.y = mouse.y;
        lastSpawn.x = mouse.x;
        lastSpawn.y = mouse.y;
      } else {
        const dist = Math.hypot(mouse.x - lastSpawn.x, mouse.y - lastSpawn.y);
        if (dist > 10 && mode !== "text") {
          spawnParticles(mouse.x, mouse.y, vx, vy, dist > 28 ? 2 : 1);
          lastSpawn.x = mouse.x;
          lastSpawn.y = mouse.y;
        }
      }

      detectTargetState(e.target);
      applyVisualState();
      ensureLoop();
    };

    const onMouseDown = (e) => {
      if (e.button !== 0) return;
      isPressed = true;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      spawnRipple(e.clientX, e.clientY);
      spawnParticles(e.clientX, e.clientY, 0, 0, 5);
      applyVisualState();
      ensureLoop();
    };

    const onMouseUp = () => {
      isPressed = false;
      applyVisualState();
    };

    const onMouseLeave = () => {
      mouse.visible = false;
      isPressed = false;
      applyVisualState();
    };

    const onMouseEnter = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.visible = true;
      applyVisualState();
      ensureLoop();
    };

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Stardust Particle & Shockwave Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9997]"
      />

      {/* Ambient Cosmic Aura */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9996] w-28 h-28 rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.22) 0%, rgba(168,85,247,0.12) 45%, transparent 72%)",
          filter: "blur(12px)",
        }}
      />

      {/* Outer Orbital Reticle */}
      <div
        ref={reticleRef}
        aria-hidden="true"
        data-mode="default"
        data-pressed="false"
        className="group pointer-events-none fixed top-0 left-0 z-[9998] opacity-0 transition-opacity duration-200"
      >
        <div className="relative w-9 h-9 transition-[width,height,transform] duration-200 ease-out group-data-[mode=interactive]:w-13 group-data-[mode=interactive]:h-13 group-data-[pressed=true]:scale-75">
          {/* Rotating Cosmic Gradient Ring */}
          <div
            className="cursor-orbit-spin absolute inset-0 rounded-full border border-dashed border-cyan-400/50 group-data-[mode=interactive]:border-pink-400/80 transition-colors duration-200"
            style={{
              boxShadow: "0 0 14px rgba(34, 211, 238, 0.18)",
            }}
          />

          {/* 4 Precision Corner Brackets */}
          <span className="absolute -top-0.5 -left-0.5 w-2 h-2 border-t-2 border-l-2 border-cyan-300 rounded-tl-[2px] transition-all duration-200 group-data-[mode=interactive]:border-pink-400 group-data-[mode=interactive]:scale-110" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 border-t-2 border-r-2 border-cyan-300 rounded-tr-[2px] transition-all duration-200 group-data-[mode=interactive]:border-pink-400 group-data-[mode=interactive]:scale-110" />
          <span className="absolute -bottom-0.5 -left-0.5 w-2 h-2 border-b-2 border-l-2 border-cyan-300 rounded-bl-[2px] transition-all duration-200 group-data-[mode=interactive]:border-pink-400 group-data-[mode=interactive]:scale-110" />
          <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 border-b-2 border-r-2 border-cyan-300 rounded-br-[2px] transition-all duration-200 group-data-[mode=interactive]:border-pink-400 group-data-[mode=interactive]:scale-110" />
        </div>
      </div>

      {/* Zero-Lag Inner Precision Core */}
      <div
        ref={coreRef}
        aria-hidden="true"
        data-mode="default"
        data-pressed="false"
        className="group pointer-events-none fixed top-0 left-0 z-[9999] opacity-0 transition-opacity duration-150"
      >
        <div
          className="transition-[width,height,border-radius,transform,background-color,box-shadow] duration-150
            w-2 h-2 rounded-full bg-white shadow-[0_0_12px_rgba(34,211,238,0.95),0_0_24px_rgba(34,211,238,0.5)]
            group-data-[mode=interactive]:w-2.5 group-data-[mode=interactive]:h-2.5 group-data-[mode=interactive]:rounded-[2px] group-data-[mode=interactive]:rotate-45 group-data-[mode=interactive]:bg-cyan-300 group-data-[mode=interactive]:shadow-[0_0_16px_rgba(236,72,153,0.9)]
            group-data-[mode=text]:w-0.5 group-data-[mode=text]:h-5 group-data-[mode=text]:rounded-full group-data-[mode=text]:bg-cyan-300 group-data-[mode=text]:shadow-[0_0_10px_rgba(34,211,238,0.9)]
            group-data-[pressed=true]:scale-75"
        />
      </div>

      {/* Optional Contextual Micro-Badge for data-cursor elements */}
      <div
        ref={labelRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] opacity-0 transition-opacity duration-150 px-2 py-0.5 rounded-full bg-zinc-950/90 border border-cyan-400/50 text-[10px] font-mono font-semibold uppercase tracking-wider text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.3)] backdrop-blur-md whitespace-nowrap"
      />
    </>
  );
}
