"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ShieldCheck } from "lucide-react";
import { getStats, profile } from "@/lib/portfolio-data";

/** Mesin ketik sederhana: mengetik → jeda → hapus → kata berikutnya. */
function useTypewriter(words: string[], speed = 65, pause = 1800) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const reduced = useRef(false);

  /* Hormati preferensi reduced-motion: tampilkan peran pertama tanpa animasi. */
  useEffect(() => {
    reduced.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced.current) setText(words[0]);
  }, [words]);

  useEffect(() => {
    if (reduced.current) return;
    const word = words[wordIndex % words.length];

    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }, 150);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            deleting ? word.slice(0, prev.length - 1) : word.slice(0, prev.length + 1)
          );
        },
        deleting ? speed / 2.2 : speed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(profile.roles);
  const stats = getStats();

  return (
    <section
      id="home"
      className="bg-grid relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* Glow radial + garis scan dekoratif */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,oklch(0.79_0.17_163/0.13),transparent_70%)]"
      />
      <div aria-hidden className="scanline pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col items-start gap-12 lg:flex-row lg:items-center lg:justify-between">
          {/* Kiri: perkenalan */}
          <div className="max-w-2xl flex-1">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
              <ShieldCheck className="size-3.5" aria-hidden />
              {profile.location} · open to collab
            </p>

            <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              <span className="font-mono text-sm text-emerald-500 sm:text-base">
                $ whoami
              </span>
              <br />
              {profile.name}
              <span className="text-glow text-emerald-400">.</span>
            </h1>

            <div className="mt-5 flex min-h-8 items-center gap-2 font-mono text-lg text-muted-foreground sm:text-xl">
              <span className="text-emerald-400">&gt;</span>
              <span>
                {typed}
                <span className="sr-only">{profile.roles[0]}</span>
              </span>
              <span className="cursor-blink" aria-hidden />
            </div>

            <p className="mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              {profile.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#certifications"
                className="rounded-md bg-emerald-500 px-6 py-3 text-sm font-semibold text-emerald-950 transition-all hover:bg-emerald-400 hover:shadow-[0_0_24px_oklch(0.79_0.17_163/0.35)]"
              >
                Lihat Sertifikasi
              </a>
              <a
                href="#writeups"
                className="rounded-md border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
              >
                Baca Writeups
              </a>
            </div>
          </div>

          {/* Kanan: jendela terminal */}
          <div className="w-full max-w-sm flex-1 lg:max-w-md">
            <div className="rounded-xl border border-border bg-card/80 shadow-2xl backdrop-blur-sm">
              {/* Bar jendela */}
              <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <span className="size-3 rounded-full bg-red-500/80" aria-hidden />
                <span className="size-3 rounded-full bg-amber-500/80" aria-hidden />
                <span className="size-3 rounded-full bg-emerald-500/80" aria-hidden />
                <span className="ml-2 font-mono text-xs text-muted-foreground">
                  jayyid@kali: ~
                </span>
              </div>
              {/* Isi terminal */}
              <div className="space-y-2.5 p-5 font-mono text-[13px] leading-relaxed">
                <p>
                  <span className="text-emerald-400">➜</span>{" "}
                  <span className="text-teal-300">whoami</span>
                </p>
                <p>
                  jayyid:{" "}
                  <span className="text-muted-foreground">
                    {profile.age} y/o security researcher
                  </span>
                </p>
                <p>
                  <span className="text-emerald-400">➜</span>{" "}
                  <span className="text-teal-300">cat</span>{" "}
                  <span className="text-muted-foreground">
                    laporan_terbaru.txt
                  </span>
                </p>
                <p className="text-muted-foreground">
                  repro CVE-2026-42031 · CKAN SQLi · target VDP
                </p>
                <p className="text-emerald-400">
                  [✓] Valid &amp; fixed. Terima kasih!
                </p>
                <p className="text-muted-foreground">
                  # belajar tidak mengenal batasan usia.
                </p>
                <p>
                  <span className="text-emerald-400">➜</span>{" "}
                  <span className="cursor-blink" aria-hidden />
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Statistik */}
        <dl className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-lg border border-border bg-card/60 p-4 text-center backdrop-blur-sm transition-colors hover:border-emerald-500/40"
            >
              <dd className="font-mono text-2xl font-bold text-emerald-400 sm:text-3xl">
                {s.value}
              </dd>
              <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>

        {/* Indikator scroll */}
        <a
          href="#about"
          aria-label="Gulir ke bagian tentang"
          className="absolute -bottom-2 left-1/2 hidden -translate-x-1/2 animate-bounce text-muted-foreground transition-colors hover:text-emerald-400 md:block"
        >
          <ArrowDown className="size-5" aria-hidden />
        </a>
      </div>
    </section>
  );
}
