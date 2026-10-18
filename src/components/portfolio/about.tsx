import { Fingerprint, MapPin } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="01"
          eyebrow="tentang_saya"
          title="Keamanan bukan produk, melainkan proses."
          description="Perjalanan, filosofi kerja, dan nilai yang saya pegang sebagai security researcher."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Narasi utama */}
          <Reveal className="lg:col-span-3">
            <div className="space-y-4 rounded-xl border border-border bg-card/60 p-6 leading-relaxed text-muted-foreground sm:p-8">
              {profile.bio.map((paragraph, i) => (
                <p key={i}>
                  {i === 0 ? (
                    <span className="float-left mr-3 mt-1 font-mono text-5xl font-bold leading-none text-emerald-400">
                      {paragraph.charAt(0)}
                    </span>
                  ) : null}
                  {i === 0 ? paragraph.slice(1) : paragraph}
                </p>
              ))}

              <div className="!mt-6 flex flex-wrap gap-2 pt-2">
                {[
                  "Responsible Disclosure",
                  "Belajar Tanpa Batas Usia",
                  "Berbagi Pengetahuan",
                  "Kolaborasi Terbuka",
                ].map(
                  (value) => (
                    <span
                      key={value}
                      className="rounded-full border border-emerald-500/25 bg-emerald-500/5 px-3 py-1 text-xs text-emerald-300"
                    >
                      {value}
                    </span>
                  )
                )}
              </div>
            </div>
          </Reveal>

          {/* Kartu identitas */}
          <Reveal delay={120} className="lg:col-span-2">
            <div className="flex h-full flex-col rounded-xl border border-border bg-card/60 p-6 sm:p-8">
              <div className="flex items-center gap-4">
                {/* Avatar monogram SVG — ringan tanpa gambar raster */}
                <div
                  className="flex size-16 shrink-0 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/10 font-mono text-xl font-bold text-emerald-400"
                  aria-hidden
                >
                  JJ
                </div>
                <div>
                  <p className="font-semibold text-foreground">{profile.name}</p>
                  <p className="font-mono text-sm text-emerald-400">
                    @{profile.handle}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="size-3" aria-hidden /> {profile.location}
                  </p>
                </div>
              </div>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <Fingerprint className="size-4 text-emerald-500" aria-hidden />
                    Fokus
                  </dt>
                  <dd className="text-right font-medium text-foreground">
                    Web App Sec &amp; VDP
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                  <dt className="text-muted-foreground">Usia</dt>
                  <dd className="font-medium text-foreground">15 tahun</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                  <dt className="text-muted-foreground">Fokus riset</dt>
                  <dd className="font-medium text-foreground">VDP &amp; Bug Bounty</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Status</dt>
                  <dd className="flex items-center gap-2 font-medium text-emerald-400">
                    <span className="relative flex size-2" aria-hidden>
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                      <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                    </span>
                    Open to learn &amp; collab
                  </dd>
                </div>
              </dl>

              <blockquote className="mt-auto pt-6">
                <p className="border-l-2 border-emerald-500/50 pl-4 font-mono text-sm italic text-muted-foreground">
                  &ldquo;Belajar tidak mengenal batasan usia.&rdquo;
                  <span className="mt-1 block text-xs not-italic text-emerald-400">
                    — prinsip yang saya pegang
                  </span>
                </p>
              </blockquote>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
