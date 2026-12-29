import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label, .cursor-pointer';
const TEXT_INPUT_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="submit"]):not([type="button"]):not([type="reset"]), textarea, select, [contenteditable="true"]';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const circleRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");

    const updateEnabled = () => {
      const active = finePointer.matches;
      setEnabled(active);
      document.documentElement.classList.toggle("has-custom-cursor", active);
    };

    updateEnabled();
    finePointer.addEventListener("change", updateEnabled);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      finePointer.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const circleEl = circleRef.current;
    if (!circleEl) return;

    let visible = false;
    let isInteractive = false;
    let isText = false;
    let isPressed = false;
    let x = -100;
    let y = -100;
    let rafId = null;

    const render = () => {
      rafId = null;
      circleEl.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      circleEl.style.opacity = visible && !isText ? "1" : "0";
      circleEl.dataset.interactive = isInteractive ? "true" : "false";
      circleEl.dataset.pressed = isPressed ? "true" : "false";
    };

    const scheduleRender = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(render);
      }
    };

    const detectTarget = (target) => {
      if (!(target instanceof Element)) {
        isInteractive = false;
        isText = false;
        return;
      }
      isText = Boolean(target.closest(TEXT_INPUT_SELECTOR));
      isInteractive = !isText && Boolean(target.closest(INTERACTIVE_SELECTOR));
    };

    const onMouseMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      visible = true;
      detectTarget(e.target);
      scheduleRender();
    };

    const onMouseDown = (e) => {
      if (e.button !== 0) return;
      x = e.clientX;
      y = e.clientY;
      isPressed = true;
      scheduleRender();
    };

    const onMouseUp = () => {
      isPressed = false;
      scheduleRender();
    };

    const onMouseLeave = () => {
      visible = false;
      isPressed = false;
      scheduleRender();
    };

    const onMouseEnter = (e) => {
      x = e.clientX;
      y = e.clientY;
      visible = true;
      detectTarget(e.target);
      scheduleRender();
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={circleRef}
      aria-hidden="true"
      data-interactive="false"
      data-pressed="false"
      className="group pointer-events-none fixed top-0 left-0 z-[9999] opacity-0 transition-opacity duration-100"
    >
      <div
        className="w-7 h-7 rounded-full transition-transform duration-150 ease-out
          bg-neutral-400/35 border border-white/45 shadow-[0_0_0_1px_rgba(0,0,0,0.45),0_2px_8px_rgba(0,0,0,0.35)]
          backdrop-blur-[1px]
          group-data-[interactive=true]:scale-115 group-data-[interactive=true]:bg-neutral-300/45 group-data-[interactive=true]:border-white/65
          group-data-[pressed=true]:scale-85 group-data-[pressed=true]:bg-neutral-300/55"
      />
    </div>
  );
}
