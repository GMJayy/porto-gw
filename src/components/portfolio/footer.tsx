import { Heart, Mail, Terminal } from "lucide-react";
import { navLinks, profile, socials } from "@/lib/portfolio-data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Logo */}
          <div className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
            <Terminal className="size-4 text-emerald-500" aria-hidden />
            <span>
              <span className="text-emerald-400">~</span>/{profile.handle}
            </span>
          </div>

          {/* Navigasi footer */}
          <nav aria-label="Navigasi footer">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-xs text-muted-foreground transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Hak cipta */}
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            © {year} {profile.name}, dibuat dengan
            <Heart className="size-3.5 fill-emerald-500 text-emerald-500" aria-hidden />
            &amp; kopi hitam
          </p>
        </div>

        {/* Sosial media — LinkedIn, Medium, Email */}
        <ul
          aria-label="Media sosial"
          className="flex flex-wrap items-center justify-center gap-3 border-t border-border pt-6"
        >
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.url}
                target={social.url.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={`${social.label}: ${social.handle}`}
                className="group flex size-10 items-center justify-center rounded-full border border-border bg-card/60 text-muted-foreground transition-all hover:border-emerald-500/50 hover:text-emerald-400 hover:shadow-[0_0_16px_oklch(0.79_0.17_163/0.2)]"
              >
                {social.icon === "svg" && social.svgPath ? (
                  <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
                    <path d={social.svgPath} />
                  </svg>
                ) : (
                  <Mail className="size-4" aria-hidden />
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
