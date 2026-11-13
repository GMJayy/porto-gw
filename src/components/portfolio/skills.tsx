import { Globe, Network, Radar, Wrench } from "lucide-react";
import { skillGroups } from "@/lib/portfolio-data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";

/* Ikon per kelompok keahlian: dipilih yang relevan dengan isinya
   (web, jaringan, riset terbuka, alat kerja). */
const groupIcons = [Globe, Network, Radar, Wrench];

/* Section keahlian sengaja memakai daftar baris, bukan grid kartu,
   agar ritmenya berbeda dari section sertifikat & hall of fame. */
export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="02"
          eyebrow="keahlian"
          title="Arsenal teknis yang teruji di lapangan."
          description="Dibangun lewat kursus & sertifikasi terstruktur, lalu diuji langsung di lapangan: praktik nyata menguji target program Vulnerability Disclosure (VDP) pemerintah dan internasional."
        />

        <Reveal>
          <div className="rounded-xl border border-border bg-card/60">
            {skillGroups.map((group, i) => {
              const Icon = groupIcons[i % groupIcons.length];
              return (
                <div
                  key={group.title}
                  className={`flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:gap-8 ${
                    i > 0 ? "border-t border-border" : ""
                  }`}
                >
                  {/* Kiri: penanda + judul kelompok */}
                  <div className="flex w-full shrink-0 items-center gap-3 sm:w-64">
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="font-semibold">{group.title}</h3>
                  </div>

                  {/* Kanan: chip keahlian */}
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-border bg-secondary/60 px-2.5 py-1 font-mono text-xs text-muted-foreground"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
