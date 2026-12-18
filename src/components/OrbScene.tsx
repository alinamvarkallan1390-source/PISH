"use client";
import { useRef } from "react";
export default function OrbScene() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      className="scene"
      role="img"
      aria-label="گوی سه‌بعدی سبز با مدارهای معلق"
      onPointerMove={(e) => {
        if (!ref.current) return;
        const r = e.currentTarget.getBoundingClientRect();
        ref.current.style.transform = `rotateX(${(e.clientY - r.top - r.height / 2) / 25}deg) rotateY(${(e.clientX - r.left - r.width / 2) / 25}deg)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      <div className="scene-grid" />
      <div ref={ref} className="orb-system">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit orbit-three" />
        <div className="orb">
          <div className="orb-lines" />
        </div>
        <span className="satellite satellite-one" />
        <span className="satellite satellite-two" />
      </div>
      <div className="float-label label-top">
        <span className="status-dot" /> ALWAYS CURIOUS
      </div>
      <div className="float-label label-code" dir="ltr">
        <span className="lime">&lt;/&gt;</span> Turning ideas into reality
      </div>
      <span className="scene-coordinate">35° DREAMS · ∞ POSSIBILITIES</span>
    </div>
  );
}
