import { ExternalLink, Globe2, Landmark, Trophy } from "lucide-react";
import { hallOfFame } from "@/lib/portfolio-data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";

/**
 * Hall of Fame — kumpulan pengakuan resmi atas responsible disclosure:
 * instansi yang mencantumkan nama / memberi apresiasi tertulis.
 */
export function HallOfFame() {
  const featured = hallOfFame.find((e) => e.featured);
  const rest = hallOfFame.filter((e) => !e.featured);

  return (
    <section id="hall-of-fame" className="scroll-mt-20 bg-card/30 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="04"
          eyebrow="hall_of_fame"
          title="Nama saya tercantum oleh mereka."
          description="Pengakuan resmi atas disclosure yang bertanggung jawab — dari kampus di Belanda, lembaga federal Amerika Serikat, hingga pemerintah daerah di Indonesia."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {/* Kartu featured — VU Amsterdam */}
          {featured && (
            <Reveal className="lg:row-span-2">
              <a
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 via-card/80 to-card/80 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_48px_oklch(0.79_0.17_163/0.18)]"
              >
                {/* Glow dekoratif */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-emerald-500/10 blur-3xl transition-all group-hover:bg-emerald-500/20"
                />

                <div className="mb-6 flex items-center justify-between">
                  <span className="inline-flex size-14 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/15 text-emerald-400 transition-transform group-hover:scale-110">
                    <Trophy className="size-7" aria-hidden />
                  </span>
                  <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                    HALL OF FAME
                  </span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight">
                  {featured.org}
                </h3>
                <p className="mt-1 font-mono text-xs text-emerald-400">
                  {featured.detail}
                </p>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {featured.description}
                </p>

                {/* Quote kebijakan CVD VU */}
                <blockquote className="my-6 rounded-lg border-l-2 border-emerald-500/60 bg-background/50 p-4 font-mono text-xs italic leading-relaxed text-muted-foreground">
                  &ldquo;If you wish, we will mention your name as a
                  vulnerability discoverer in our hall of fame.&rdquo;
                  <span className="mt-2 block not-italic text-emerald-400">
                    — VU Amsterdam, CVD Policy
                  </span>
                </blockquote>

                <div className="flex items-center justify-between border-t border-border pt-4">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Globe2 className="size-3.5" aria-hidden />
                    {featured.country} · {featured.year}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-400">
                    Lihat halaman resmi
                    <ExternalLink
                      className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </div>
              </a>
            </Reveal>
          )}

          {/* Pengakuan lainnya */}
          {rest.map((entry, i) => (
            <Reveal key={entry.org} delay={(i % 2) * 100}>
              <article className="group flex h-full flex-col rounded-xl border border-border bg-card/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <span className="flex size-11 items-center justify-center rounded-lg border border-border bg-secondary/60 text-emerald-400 transition-transform group-hover:scale-110">
                    <Landmark className="size-5" aria-hidden />
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground/60">
                    0x0{i + 2}
                  </span>
                </div>

                <h3 className="text-lg font-bold tracking-tight">
                  {entry.url !== "#" ? (
                    <a
                      href={entry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-emerald-300"
                    >
                      {entry.org}
                    </a>
                  ) : (
                    entry.org
                  )}
                </h3>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {entry.detail}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {entry.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Globe2 className="size-3.5" aria-hidden />
                    {entry.country} · {entry.year}
                  </span>
                  {entry.url !== "#" && (
                    <a
                      href={entry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-emerald-400 transition-colors hover:text-emerald-300"
                      aria-label={`Buka halaman pengakuan ${entry.org}`}
                    >
                      Buka
                      <ExternalLink className="size-3.5" aria-hidden />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
