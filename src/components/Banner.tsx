"use client";

import {
  CSSProperties,
  MouseEventHandler,
  useEffect,
  useRef,
  useState,
} from "react";

const STAR_COLORS = ["#2D1B2E", "#7A5C7A", "#C9A0DC", "#D4A5A5"];
const FALL_ANIMATIONS = ["fall-1", "fall-2", "fall-3"];
const SHINE_ANIMATIONS = ["shine-1", "shine-2"];
const STAR_SIZE = 26;
const SPAWN_DISTANCE = 70;

const makeStarSvg = (color: string, size: number) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24"><path d="m21.137 11.519-2.726-.779a7.453 7.453 0 0 1-5.151-5.151l-.779-2.726a.52.52 0 0 0-.962 0l-.779 2.726a7.453 7.453 0 0 1-5.151 5.151l-2.726.779a.5.5 0 0 0 0 .962l2.726.779a7.453 7.453 0 0 1 5.151 5.151l.779 2.726a.5.5 0 0 0 .962 0l.779-2.726a7.453 7.453 0 0 1 5.151-5.151l2.726-.779a.5.5 0 0 0 0-.962z" fill="${color}"/></svg>`;

interface Dot {
  style: CSSProperties;
}

export default function Banner() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const prevPos = useRef({ x: 0, y: 0 });
  const [dots, setDots] = useState<Dot[]>([]);

  // Spawn twinkling background dots on mount
  useEffect(() => {
    if (!bannerRef.current) return;
    const count = Math.floor(Math.random() * 31) + 30; // 30–60
    const { offsetWidth: w, offsetHeight: h } = bannerRef.current;
    const next: Dot[] = [];

    for (let i = 0; i < count; i++) {
      const size = Math.floor(Math.random() * 3) + 1;
      const anim = SHINE_ANIMATIONS[Math.floor(Math.random() * 2)];
      const delay = Math.floor(Math.random() * 10);
      next.push({
        style: {
          position: "absolute",
          width: size,
          height: size,
          top: Math.floor(Math.random() * h),
          left: Math.floor(Math.random() * w),
          pointerEvents: "none",
          animation: `${anim} 1.5s ease ${delay}s infinite alternate`,
        },
      });
    }

    setDots(next);
  }, []);

  const handleMouseMove: MouseEventHandler<HTMLDivElement> = (e) => {
    const { offsetX: x, offsetY: y } = e.nativeEvent;

    // Glow effect — brief purple radiance at cursor position
    if (bannerRef.current) {
      const glow = document.createElement("div");
      Object.assign(glow.style, {
        position: "absolute",
        top: `${y}px`,
        left: `${x}px`,
        width: "1px",
        height: "1px",
        background: "transparent",
        boxShadow: "0 0 20px 10px rgba(0,0,0,0.12)",
        pointerEvents: "none",
      });
      bannerRef.current.appendChild(glow);
      setTimeout(() => bannerRef.current?.removeChild(glow), 100);
    }

    // Star particle — only when mouse moved > SPAWN_DISTANCE px
    const dx = x - prevPos.current.x;
    const dy = y - prevPos.current.y;
    if (Math.sqrt(dx * dx + dy * dy) < SPAWN_DISTANCE || !bannerRef.current)
      return;

    const color = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
    const anim = FALL_ANIMATIONS[Math.floor(Math.random() * FALL_ANIMATIONS.length)];

    const particle = document.createElement("div");
    particle.innerHTML = makeStarSvg(color, STAR_SIZE);
    Object.assign(particle.style, {
      position: "absolute",
      top: `${y}px`,
      left: `${x}px`,
      pointerEvents: "none",
      animation: `${anim} 1.5s ease forwards`,
    });

    bannerRef.current.appendChild(particle);
    setTimeout(() => bannerRef.current?.removeChild(particle), 1000);

    prevPos.current = { x, y };
  };

  return (
    <div
      ref={bannerRef}
      className="relative w-full rounded-t"
      style={{
        minHeight: 200,
        background: "linear-gradient(to bottom, var(--primary) 0%, var(--bg) 100%)",
        zIndex: 0,
      }}
      onMouseMove={handleMouseMove}
    >
      {dots.map((dot, i) => (
        <div key={i} style={dot.style}>
          <span
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              backgroundColor: "#333",
              opacity: 0.6,
            }}
          />
        </div>
      ))}
    </div>
  );
}
