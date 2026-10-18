import { Reveal } from "./reveal";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

/** Kepala section konsisten: penomoran monospace + judul besar. */
export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <Reveal className="mb-12">
      <p className="mb-2 font-mono text-sm text-emerald-400">
        {index}.{" "}
        <span className="text-muted-foreground">{"// "}{eyebrow}</span>
      </p>
      <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
