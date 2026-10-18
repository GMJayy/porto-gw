import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { About } from "@/components/portfolio/about";
import { Skills } from "@/components/portfolio/skills";
import { Certifications } from "@/components/portfolio/certifications";
import { HallOfFame } from "@/components/portfolio/hall-of-fame";
import { Writeups } from "@/components/portfolio/writeups";
import { Contact } from "@/components/portfolio/contact";
import { Footer } from "@/components/portfolio/footer";

/**
 * Portofolio Cybersecurity — Jayyid Jiddan As Sidiq (@gm.jayy).
 * Seluruh konten diambil dari src/lib/portfolio-data.ts (mudah diedit).
 * Render statis + JS klien minimal = sangat ringan dan cepat.
 */
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Certifications />
        <HallOfFame />
        <Writeups />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
