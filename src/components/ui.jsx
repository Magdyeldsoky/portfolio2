import { useEffect, useRef, useState } from "react";
import { asset } from "@/data/site";

export function Reveal({ children, className = "", delay = 0, as = "div" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { queueMicrotask(() => setShown(true)); return; }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const El = as;
  return (
    <El ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${shown ? "in" : ""} ${className}`}>
      {children}
    </El>
  );
}

export function SectionHead({ index, label, title, intro }) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <p className="label mb-3 flex items-center gap-3">
        <span className="text-accent">{index}</span>
        <span className="h-px w-8 bg-line-strong" />
        {label}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-muted leading-relaxed">{intro}</p>}
    </Reveal>
  );
}

export function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`border-t border-line py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function Img({ src, alt, className = "", ...rest }) {
  return <img src={asset(src)} alt={alt} loading={import.meta.env.VITE_EAGER ? "eager" : "lazy"} decoding={import.meta.env.VITE_EAGER ? "sync" : "async"} className={className} {...rest} />;
}

export function Tag({ children }) {
  return (
    <span className="rounded-sm border border-line-strong px-2 py-1 font-mono text-[11px] text-muted">{children}</span>
  );
}

export function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);
  if (!item) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/85 p-4"
    >
      <button onClick={onClose} className="label absolute right-4 top-4 rounded border border-white/30 px-3 py-2 !text-white">
        Close
      </button>
      <img src={asset(item.image)} alt={item.title} className="max-h-[80vh] max-w-full rounded-sm bg-white object-contain" />
      <p className="mt-3 font-mono text-xs text-white/80">{item.title}</p>
    </div>
  );
}

export const Icon = ({ name, className = "h-5 w-5" }) => {
  const p = {
    mail: "M3 6h18v12H3zM3 7l9 7 9-7",
    phone: "M6 3h3l2 5-2 1.5a11 11 0 006 6L16 13l5 2v3a2 2 0 01-2 2A16 16 0 014 5a2 2 0 012-2z",
    whatsapp: "M4 20l1.2-4A8 8 0 1112 20a8 8 0 01-4-1zM9 9c0 3 3 6 6 6l1-2-2-1-1 .8c-1-.4-2-1.4-2.4-2.4L11 10l-1-2z",
    linkedin: "M4 9h3v11H4zM5.5 4a1.7 1.7 0 110 3.4 1.7 1.7 0 010-3.4zM10 9h3v1.6c.6-1 1.7-1.8 3.3-1.8 2.8 0 3.7 1.8 3.7 4.5V20h-3v-6c0-1.4-.4-2.3-1.7-2.3S13 12.7 13 14v6h-3z",
    github: "M9 19c-4 1-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 00-1.300-3.200 4.200 4.200 0 00-.1-3.200s-1-.3-3.400 1.300a11.600 11.600 0 00-6 0C6.800 3.800 5.800 4.100 5.800 4.100a4.200 4.200 0 00-.1 3.200A4.600 4.600 0 004.400 10.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21",
    arrow: "M7 17L17 7M8 7h9v9",
    download: "M12 4v11m0 0l-4-4m4 4l4-4M5 20h14",
    sun: "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5",
    moon: "M20 14.500A8 8 0 019.500 4 8 8 0 1020 14.500z",
    menu: "M4 7h16M4 12h16M4 17h16",
    close: "M6 6l12 12M18 6L6 18",
  }[name];
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={p} />
    </svg>
  );
};
