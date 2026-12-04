import { useEffect, useRef } from "react";

// Animated three-phase sine waves drawn on a canvas. Static when the user prefers reduced motion.
export default function SineWave({ className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf, w, h, t = 0;
    const size = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const accent = css("--c-accent");
      const line = css("--c-line-strong");
      ctx.strokeStyle = line; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
      const phases = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
      phases.forEach((ph, i) => {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const y = h / 2 + Math.sin((x / w) * Math.PI * 4 - t + ph) * h * 0.34;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = accent;
        ctx.globalAlpha = i === 0 ? 1 : 0.28;
        ctx.lineWidth = i === 0 ? 2 : 1.2;
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    };
    const loop = () => { t += 0.03; draw(); raf = requestAnimationFrame(loop); };
    size();
    reduce ? draw() : loop();
    const onResize = () => { size(); if (reduce) draw(); };
    window.addEventListener("resize", onResize);
    const mo = new MutationObserver(() => reduce && draw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); mo.disconnect(); };
  }, []);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
