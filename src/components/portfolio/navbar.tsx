"use client";

import { useCallback, useEffect, useState } from "react";
import { Menu, X, Terminal } from "lucide-react";
import { navLinks, profile } from "@/lib/portfolio-data";

/**
 * Navbar elegan: fixed dengan backdrop blur, indikator progress baca,
 * penanda section aktif (IntersectionObserver), dan menu mobile.
 * Sengaja tanpa library eksternal agar bundle tetap minimal.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  /* Efek blur saat scroll + progress bar baca */
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(y > 24);
        setProgress(max > 0 ? Math.min(y / max, 1) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* Penanda section aktif saat navigasi smooth-scroll */
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // Garis pandang sempit di sepertiga atas layar → deteksi section yang sedang "dihadapi"
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* Tutup menu mobile saat ukuran layar kembali besar */
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeMenu = useCallback(() => setOpen(false), []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border shadow-[0_1px_24px_oklch(0_0_0/0.25)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Progress bar baca — tipis di tepi atas navbar */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-emerald-500 to-teal-300 transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />

      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        {/* Logo terminal */}
        <a
          href="#home"
          className="group flex items-center gap-2 font-mono text-sm text-foreground/90 transition-colors hover:text-emerald-400"
          aria-label="Kembali ke beranda"
        >
          <Terminal
            className="size-4 text-emerald-400 transition-transform group-hover:rotate-6"
            aria-hidden
          />
          <span>
            <span className="text-emerald-400">~</span>/
            {profile.handle}
            <span className="cursor-blink" />
          </span>
        </a>

        {/* Tautan desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link, i) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className={`group relative rounded-md px-3 py-2 text-sm transition-colors ${
                  active === link.id
                    ? "text-emerald-400"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="mr-1 font-mono text-[11px] text-emerald-500/70">
                  {String(i + 1).padStart(2, "0")}.
                </span>
                {link.label}
                <span
                  data-active={active === link.id}
                  className="nav-underline absolute inset-x-3 -bottom-px h-px bg-emerald-400"
                />
              </a>
            </li>
          ))}
          <li className="ml-2">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 font-mono text-sm text-emerald-400 transition-all hover:bg-emerald-500/20 hover:shadow-[0_0_16px_oklch(0.79_0.17_163/0.25)]"
            >
              $ contact_me
            </a>
          </li>
        </ul>

        {/* Tombol menu mobile */}
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Tutup menu" : "Buka menu"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Panel menu mobile */}
      <div
        id="menu-mobile"
        className={`overflow-hidden border-border bg-background/95 backdrop-blur-md transition-[max-height,opacity] duration-300 ease-out md:hidden ${
          open
            ? "max-h-[min(34rem,calc(100dvh-4.5rem))] overflow-y-auto overscroll-contain border-b opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <ul className="space-y-1 px-4 pb-4 pt-2">
          {navLinks.map((link, i) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={closeMenu}
                className={`flex min-h-11 w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors ${
                  active === link.id
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <span className="font-mono text-[11px] text-emerald-500/70">
                  {String(i + 1).padStart(2, "0")}.
                </span>
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-1">
            <a
              href={`mailto:${profile.email}`}
              className="flex min-h-11 items-center justify-center rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-2.5 text-center font-mono text-sm text-emerald-400"
            >
              $ contact_me
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
