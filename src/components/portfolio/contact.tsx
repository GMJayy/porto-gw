import { Mail, MessageSquare } from "lucide-react";
import { profile, socials } from "@/lib/portfolio-data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";

const brandIcon: Record<string, string> = {
  GitHub: "M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.66.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.2.67.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z",
  Medium:
    "M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42S20.96 8.46 20.96 12ZM24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12Z",
  LinkedIn:
    "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z",
  "X / Twitter":
    "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z",
};

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-card/30 py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="06"
          eyebrow="kontak"
          title="Mau diskusi, kolaborasi, atau sekadar paling?"
          description="Saya terbuka untuk berdiskusi, berkolaborasi, atau belajar dari siapa saja di bidang keamanan siber. Jangan ragu untuk terhubung!"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* CTA email utama */}
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 via-card/70 to-card/70 p-8">
              <div>
                <span className="mb-5 inline-flex size-12 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                  <MessageSquare className="size-6" aria-hidden />
                </span>
                <h3 className="text-xl font-semibold">
                  Respons cepat lewat email
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                  Untuk permintaan diskusi, kolaborasi riset, atau koordinasi
                  disclosure — kirim email langsung. Saya biasanya membalas
                  dalam 1×24 jam.
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-6 inline-flex items-center gap-2 rounded-md bg-emerald-500 px-6 py-3 font-mono text-sm font-semibold text-emerald-950 transition-all hover:bg-emerald-400 hover:shadow-[0_0_24px_oklch(0.79_0.17_163/0.35)]"
                >
                  <Mail className="size-4" aria-hidden />
                  {profile.email}
                </a>
              </div>
              <p className="mt-8 font-mono text-[11px] text-muted-foreground">
                # PGP key tersedia atas permintaan — encrypted comm preferred.
              </p>
            </div>
          </Reveal>

              {/* Grid sosial */}
          <div className="grid gap-4 content-start sm:grid-cols-2">
            {socials.map((social, i) => (
              <Reveal key={social.label} delay={i * 80}>
                <a
                  href={social.url}
                  target={social.url.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between rounded-xl border border-border bg-card/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40"
                >
                  <div className="mb-3 flex items-center justify-between">
                    {social.icon === "svg" && social.svgPath ? (
                      <svg
                        viewBox="0 0 24 24"
                        className="size-6 fill-current text-muted-foreground transition-colors group-hover:text-emerald-400"
                        aria-hidden
                      >
                        <path d={social.svgPath ?? brandIcon[social.label] ?? ""} />
                      </svg>
                    ) : (
                      <Mail
                        className="size-6 text-muted-foreground transition-colors group-hover:text-emerald-400"
                        aria-hidden
                      />
                    )}
                    <span className="font-mono text-[10px] text-muted-foreground/50">
                      0x0{i + 1}
                    </span>
                  </div>
                  <p className="text-sm font-semibold">{social.label}</p>
                  <p className="truncate font-mono text-xs text-muted-foreground">
                    {social.handle}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
