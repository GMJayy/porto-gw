import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { About } from "@/components/portfolio/about";
import { Skills } from "@/components/portfolio/skills";
import { Certifications } from "@/components/portfolio/certifications";
import { HallOfFame } from "@/components/portfolio/hall-of-fame";
import { Writeups } from "@/components/portfolio/writeups";
import { Contact } from "@/components/portfolio/contact";
import { Footer } from "@/components/portfolio/footer";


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

// Production
