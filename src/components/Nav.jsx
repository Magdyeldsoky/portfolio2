import { useEffect, useState } from "react";
import { nav, profile } from "@/data/site";
import { Icon } from "./ui";

export default function Nav() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch { /* storage unavailable */ }
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled || open ? "border-b border-line bg-bg/90 backdrop-blur" : ""}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-mono text-sm font-medium tracking-tight">
          M.ElDsoky<span className="text-accent">_</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-accent">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} className="rounded p-2 text-muted hover:text-accent">
            <Icon name={dark ? "sun" : "moon"} />
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="rounded p-2 text-muted md:hidden">
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line bg-bg px-5 pb-6 pt-3 md:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-line py-4 font-mono text-sm uppercase tracking-widest">
              {n.label}
              <span className="text-accent">→</span>
            </a>
          ))}
          <a href={profile.cv} onClick={() => setOpen(false)} className="hidden" />
        </nav>
      )}
    </header>
  );
}
