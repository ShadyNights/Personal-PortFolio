"use client";

import { useEffect, useRef } from "react";

/** Lightweight cursor ornament for fine-pointer devices. It never replaces native controls. */
export default function CursorFX() {
  const dotRef = useRef<HTMLSpanElement | null>(null);
  const ringRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let frame = 0;
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;

    const render = () => {
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      const distance = Math.hypot(targetX - ringX, targetY - ringY);
      if (visible && distance > 0.45) frame = window.requestAnimationFrame(render);
      else frame = 0;
    };

    const scheduleRender = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        visible = true;
        dot.dataset.visible = "true";
        ring.dataset.visible = "true";
        ringX = targetX;
        ringY = targetY;
      }
      scheduleRender();
      const target = event.target instanceof Element ? event.target.closest("a, button, input, textarea, select, [role='button']") : null;
      ring.dataset.active = target ? "true" : "false";
    };
    const onLeave = () => {
      visible = false;
      dot.dataset.visible = "false";
      ring.dataset.visible = "false";
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="cursor-fx" aria-hidden="true">
      <span ref={ringRef} className="cursor-fx-ring" data-visible="false" data-active="false" />
      <span ref={dotRef} className="cursor-fx-dot" data-visible="false" />
    </div>
  );
}
