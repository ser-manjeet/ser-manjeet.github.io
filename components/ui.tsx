"use client";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { EMAIL } from "../lib/mailto";

const links = ["skills", "experience", "plugins", "projects", "contact"];

export function Nav() {
  const [active, setActive] = useState("");
  const [theme, setTheme] = useState("dark");
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    setTheme(root.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
    const onScroll = () => {
      const p = root.scrollTop / (root.scrollHeight - root.clientHeight || 1);
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    links.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur">
      <div ref={bar} className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent to-accent2" />
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="font-mono font-semibold">manjeet<span className="text-accent">.dev</span></a>
        <ul className="hidden gap-6 text-sm capitalize sm:flex">
          {links.map((id) => (
            <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined}
              className={active === id ? "text-ink underline decoration-accent decoration-2 underline-offset-8" : "text-muted hover:text-ink"}>{id}</a></li>
          ))}
        </ul>
        <button onClick={toggle} className="btn-ghost !px-3 !py-1.5 text-sm" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
          {theme === "dark" ? "☀ Light" : "☾ Dark"}
        </button>
      </nav>
    </header>
  );
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export function CountUp({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !ref.current) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / 1200, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{prefix}{n.toLocaleString("en-US")}{suffix}</span>;
}

export function SkillTabs({ skills }: { skills: Record<string, string> }) {
  const groups = Object.keys(skills);
  const [tab, setTab] = useState("All");
  const shown = (tab === "All" ? groups : [tab]).flatMap((g) => skills[g].split(", "));
  return (
    <div>
      <div role="group" aria-label="Filter skills" className="mb-6 flex flex-wrap gap-2">
        {["All", ...groups].map((g) => <button key={g} aria-pressed={tab === g} onClick={() => setTab(g)} className="chip-btn">{g}</button>)}
      </div>
      <ul className="flex flex-wrap gap-3">{shown.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
    </div>
  );
}

export function ProjectCard({ index, name, text, tech, badge, href }: { index: number; name: string; text: string; tech: string; badge?: string; href?: string }) {
  const move = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <article onMouseMove={move} className="card flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-sm text-accent">0{index + 1}</span>
        {badge && <span className="chip !py-0.5 !text-xs">{badge}</span>}
      </div>
      <h3 className="mt-6 text-2xl font-semibold">{name}</h3>
      <p className="mt-2 flex-1 text-muted">{text}</p>
      <ul className="mt-5 flex flex-wrap gap-2">{tech.split(", ").map((t) => <li key={t} className="chip !py-0.5 !text-xs">{t}</li>)}</ul>
      {href && <a href={href} target="_blank" rel="noopener noreferrer" className="mt-5 font-medium text-accent hover:underline">View on WordPress.org ↗</a>}
    </article>
  );
}

export function CopyEmail() {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setDone(true); setTimeout(() => setDone(false), 2000); } catch {}
  };
  return <button onClick={copy} className="btn-ghost font-mono text-sm" aria-live="polite">{done ? "Copied ✓" : `${EMAIL} ⧉`}</button>;
}
