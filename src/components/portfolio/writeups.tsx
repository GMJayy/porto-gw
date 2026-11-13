import { ArrowUpRight, CalendarDays, Clock3, Rss } from "lucide-react";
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

/* Writeup tampil full-width sebagai artikel utama, bukan grid kartu
   (diisi kartu CTA palsu saat jumlah artikel masih sedikit). */
export function Writeups() {
  return (
    <section id="writeups" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="05"
          eyebrow="medium_writeups"
          title="Dokumentasi pengujian di Medium."
          description="Writeup VDP & pengujian keamanan, termasuk reproduksi CVE publik terhadap target VDP, ditulis agar pembaca memahami proses, dampak, dan mitigasinya."
        />

        {writeups.map((post) => (
          <Reveal key={post.title}>
            <a
              href={post.mediumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-5 rounded-xl border border-border bg-card/80 p-6 transition-colors duration-300 hover:border-emerald-500/40 sm:p-8"
              aria-label={`Baca writeup: ${post.title} di Medium`}
            >
              {/* Baris meta */}
              <div className="flex flex-wrap items-center gap-2">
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

              <h3 className="text-pretty text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-emerald-300 sm:text-2xl">
                {post.title}
              </h3>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {post.excerpt}
              </p>

              {/* Tag + CTA */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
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
                <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-400">
                  Baca di Medium
                  <ArrowUpRight
                    className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </div>
            </a>
          </Reveal>
        ))}

        {/* Baris kecil: tautan ke profil Medium */}
        <Reveal delay={80}>
          <a
            href={`https://medium.com/@${profile.handle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 flex items-center justify-between gap-4 rounded-lg border border-dashed border-border px-5 py-4 transition-colors hover:border-emerald-500/50"
            aria-label="Buka seluruh artikel di profil Medium"
          >
            <span className="flex items-center gap-3 text-sm text-muted-foreground">
              <Rss
                className="size-4 text-emerald-400 transition-transform group-hover:scale-110"
                aria-hidden
              />
              Writeup berikutnya sedang disiapkan. Ikuti profil Medium saya
              untuk riset keamanan selanjutnya.
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-emerald-400">
              medium.com/@{profile.handle}
              <ArrowUpRight
                className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
