import { ArrowUpRight, BookOpen, CalendarDays, Clock3, Rss } from "lucide-react";
import { profile, writeups } from "@/lib/portfolio-data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";

/* Warna kode tingkat kesulitan — konsisten dengan konvensi HTB/THM */
const difficultyStyle: Record<string, string> = {
  Easy: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  Medium: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  Hard: "border-orange-500/40 bg-orange-500/10 text-orange-300",
  Insane: "border-red-500/40 bg-red-500/10 text-red-300",
};

export function Writeups() {
  return (
    <section id="writeups" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="05"
          eyebrow="medium_writeups"
          title="Dokumentasi pengujian di Medium."
          description="Writeup VDP & pengujian keamanan — termasuk reproduksi CVE publik terhadap target VDP — ditulis agar pembaca memahami proses, dampak, dan mitigasinya."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {writeups.map((post, i) => (
            <Reveal key={post.title} delay={(i % 2) * 100}>
              <a
                href={post.mediumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-xl border border-border bg-card/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-[0_10px_40px_oklch(0.79_0.17_163/0.12)]"
                aria-label={`Baca writeup: ${post.title} di Medium`}
              >
                {/* Baris meta atas */}
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-teal-500/40 bg-teal-500/10 px-2 py-0.5 font-mono text-[11px] text-teal-300">
                    {post.platform}
                  </span>
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${difficultyStyle[post.difficulty]}`}
                  >
                    {post.difficulty}
                  </span>
                  <span className="ml-auto inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                    <CalendarDays className="size-3" aria-hidden />
                    {post.date}
                    <span aria-hidden>·</span>
                    <Clock3 className="size-3" aria-hidden />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-pretty text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-emerald-300">
                  {post.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>

                {/* Tag + CTA */}
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                  <ul className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded bg-secondary/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                      >
                        #{tag}
                      </li>
                    ))}
                  </ul>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-emerald-400">
                    <BookOpen className="size-3.5" aria-hidden />
                    Baca
                    <ArrowUpRight
                      className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}

          {/* Kartu CTA ke profil Medium */}
          <Reveal delay={writeups.length % 2 * 100}>
            <a
              href={`https://medium.com/@${profile.handle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-56 flex-col items-start justify-center gap-4 rounded-xl border border-dashed border-emerald-500/40 bg-emerald-500/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/60 hover:bg-emerald-500/10"
              aria-label="Buka seluruh artikel di profil Medium"
            >
              <span className="flex size-11 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 transition-transform group-hover:scale-110">
                <Rss className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="text-lg font-semibold transition-colors group-hover:text-emerald-300">
                  Writeup berikutnya sedang disiapkan…
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Ikuti profil Medium saya untuk writeup VDP &amp; riset
                  keamanan selanjutnya.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-400">
                medium.com/@{profile.handle}
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
