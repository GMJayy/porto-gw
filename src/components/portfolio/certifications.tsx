"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Award,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  GraduationCap,
  Hourglass,
  MousePointerClick,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  certCategories,
  certifications,
  type CertCategory,
} from "@/lib/portfolio-data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";

const categoryIcon: Record<CertCategory, typeof Award> = {
  VDP: ShieldCheck,
  Sertifikasi: Award,
  Course: GraduationCap,
};

export function Certifications() {
  const [filter, setFilter] = useState<(typeof certCategories)[number]>("Semua");
  /** Index sertifikat yang sedang dibuka di viewer (null = tertutup). */
  const [viewer, setViewer] = useState<number | null>(null);

  const visible = useMemo(
    () =>
      filter === "Semua"
        ? certifications
        : certifications.filter((c) => c.category === filter),
    [filter]
  );

  const isOpen = viewer !== null;
  const active = viewer !== null ? visible[viewer] : null;

  /* Esc menutup, ←/→ menelusuri, scroll body dikunci selama viewer terbuka. */
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setViewer(null);
      if (e.key === "ArrowRight")
        setViewer((v) => (v === null ? v : (v + 1) % visible.length));
      if (e.key === "ArrowLeft")
        setViewer((v) =>
          v === null ? v : (v - 1 + visible.length) % visible.length
        );
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, visible.length]);

  return (
    <section
      id="certifications"
      className="scroll-mt-20 bg-card/30 py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="03"
          eyebrow="sertifikat_apresiasi"
          title="Sertifikat & apresiasi yang sudah saya kumpulkan."
          description="Kombinasi apresiasi resmi program Vulnerability Disclosure dari instansi pemerintah dan lembaga internasional, sertifikat keamanan, serta penyelesaian course terstruktur."
        />

        {/* Filter kategori */}
        <Reveal className="mb-8">
          <div
            role="tablist"
            aria-label="Filter sertifikat berdasarkan kategori"
            className="flex flex-wrap gap-2"
          >
            {certCategories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-all duration-200 ${
                  filter === cat
                    ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300 shadow-[0_0_12px_oklch(0.79_0.17_163/0.2)]"
                    : "border-border bg-card/60 text-muted-foreground hover:border-emerald-500/30 hover:text-foreground"
                }`}
              >
                {cat}
                <span className="ml-1.5 text-[10px] opacity-60">
                  {cat === "Semua"
                    ? certifications.length
                    : certifications.filter((c) => c.category === cat).length}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid kartu sertifikat */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((cert, i) => {
            const Icon = categoryIcon[cert.category];
            const hasVerifyLink = cert.verified && cert.verifyUrl !== "#";
            return (
              <Reveal key={`${cert.name}-${cert.issuer}`} delay={(i % 3) * 90}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-[0_10px_40px_oklch(0.79_0.17_163/0.12)]">
                  {/* Sudut dekoratif ala HUD */}
                  <span
                    aria-hidden
                    className="absolute right-0 top-0 size-10 border-b border-l border-emerald-500/25 transition-all group-hover:size-14 group-hover:border-emerald-400/50"
                  />

                  <div className="mb-4 flex items-start justify-between gap-3">
                    <span className="flex size-11 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 transition-transform group-hover:scale-110">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    {cert.verified ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                        <BadgeCheck className="size-3.5" aria-hidden />
                        Resmi
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                        <Hourglass className="size-3.5" aria-hidden />
                        In Progress
                      </span>
                    )}
                  </div>

                  <h3 className="text-pretty text-lg font-bold leading-snug tracking-tight">
                    {cert.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {cert.issuer} · {cert.year}
                  </p>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {cert.description}
                  </p>

                  {cert.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setViewer(i)}
                      aria-label={`Lihat dokumen ${cert.name}`}
                      className="group/th relative mt-4 block aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-secondary/40 transition-colors hover:border-emerald-500/40"
                    >
                      <Image
                        src={cert.imageUrl}
                        alt={`Dokumen ${cert.name} — ${cert.issuer}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain transition-transform duration-300 group-hover/th:scale-[1.03]"
                      />
                      <span className="pointer-events-none absolute inset-0 flex items-center justify-center gap-1.5 bg-black/55 font-mono text-xs text-emerald-300 opacity-0 transition-opacity duration-200 group-hover/th:opacity-100">
                        <Eye className="size-4" aria-hidden />
                        Lihat Sertifikat
                      </span>
                    </button>
                  )}

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                    <code className="truncate font-mono text-[11px] text-muted-foreground">
                      {cert.credentialId !== "—"
                        ? `ID: ${cert.credentialId}`
                        : cert.issuer}
                    </code>
                    {hasVerifyLink && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                        aria-label={`Verifikasi kredensial ${cert.name}`}
                      >
                        Verifikasi
                        <ExternalLink className="size-3.5" aria-hidden />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Catatan kaki */}
        <Reveal className="mt-8">
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <MousePointerClick
              className="size-4 text-emerald-500"
              aria-hidden
            />
            Klik gambar sertifikat untuk melihat dokumen asli — navigasi viewer
            memakai tombol ← / → atau panah di layar.
          </p>
        </Reveal>
      </div>

      {/* Viewer sertifikat (lightbox) */}
      {active?.imageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Dokumen sertifikat ${active.name} — ${active.issuer}`}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
        >
          <button
            type="button"
            aria-label="Tutup tampilan sertifikat"
            onClick={() => setViewer(null)}
            className="absolute inset-0 cursor-zoom-out bg-black/85 backdrop-blur-sm"
          />

          <div className="relative w-full max-w-5xl animate-in fade-in zoom-in-95 overflow-hidden rounded-xl border border-border bg-card shadow-2xl duration-200">
            {/* Bar judul */}
            <div className="flex items-center gap-3 border-b border-border px-5 py-3">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold">
                  {active.name}
                </h3>
                <p className="truncate font-mono text-[11px] text-muted-foreground">
                  {active.issuer} · {active.year}
                  {active.credentialId !== "—"
                    ? ` · ID: ${active.credentialId}`
                    : ""}
                </p>
              </div>
              <span className="ml-auto shrink-0 font-mono text-[11px] text-muted-foreground">
                {(viewer ?? 0) + 1}/{visible.length}
              </span>
              <button
                type="button"
                onClick={() => setViewer(null)}
                autoFocus
                aria-label="Tutup"
                className="shrink-0 rounded-md border border-border p-1.5 text-muted-foreground transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            {/* Gambar dokumen */}
            <div className="relative h-[62vh] w-full bg-black/40 sm:h-[70vh]">
              <Image
                src={active.imageUrl}
                alt={`Dokumen ${active.name} — ${active.issuer}`}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain"
                priority
              />
            </div>

            {/* Navigasi prev/next */}
            {visible.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setViewer((v) =>
                      v === null ? v : (v - 1 + visible.length) % visible.length
                    )
                  }
                  aria-label="Sertifikat sebelumnya"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-border bg-card/90 p-2 text-foreground transition-all hover:border-emerald-500/50 hover:text-emerald-400"
                >
                  <ChevronLeft className="size-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setViewer((v) => (v === null ? v : (v + 1) % visible.length))
                  }
                  aria-label="Sertifikat berikutnya"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-border bg-card/90 p-2 text-foreground transition-all hover:border-emerald-500/50 hover:text-emerald-400"
                >
                  <ChevronRight className="size-5" aria-hidden />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
