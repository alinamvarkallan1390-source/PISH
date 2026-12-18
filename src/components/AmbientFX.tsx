"use client";
import { useEffect, useRef } from "react";
export default function AmbientFX() {
  const bar = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const scroll = () => {
      if (bar.current) {
        const height = document.documentElement.scrollHeight - innerHeight;
        bar.current.style.scale = `${height > 0 ? scrollY / height : 0} 1`;
      }
    };
    let frame = 0;
    const move = (e: PointerEvent) => {
      if (reduced || e.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (glow.current)
          glow.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      });
    };
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    scroll();
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <>
      <div className="reading-progress" ref={bar} />
      <div className="ambient-pointer" ref={glow} aria-hidden="true" />
      <div className="ambient-stars" aria-hidden="true" />
    </>
  );
}
