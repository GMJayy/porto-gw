/**
 * Pembuatan structured data JSON-LD (Person + ProfilePage).
 *
 * Catatan: logika ini sengaja ditaruh di modul .ts terpisah, bukan di
 * frontmatter Layout.astro, karena compiler Astro 7 punya bug parsing saat
 * frontmatter memuat kombinasi template literal + arrow-function object
 * (`=> ({ ... })`), yang memicu "Expected `}` but found `:`".
 */

/** Domain kanonik (non-www, mengikuti redirect produksi). */
export const SITE_URL = "https://jayy.my.id";

import { certifications } from "@/data/portfolio";

/** Structured data Person untuk hasil pencarian & pengetahuan Google. */
function buildPersonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jayyid Jiddan As Sidiq",
    alternateName: "Jayy",
    url: `${SITE_URL}/`,
    email: "mailto:researcher.jayy@gmail.com",
    jobTitle: "Cybersecurity Researcher",
    description:
      "Security researcher 15 tahun dari Indonesia, tertarik pada Web Application Security dan Network Penetration Testing. Aktif dalam program Vulnerability Disclosure melalui Bugcrowd dan VDP self-hosted; memperoleh apresiasi dari pemerintah RI, WHO, VU Amsterdam, Utrecht University (UU.nl), dan UiO-CERT.",
    image: [`${SITE_URL}/og-image.png`],
    nationality: { "@type": "Country", name: "Indonesia" },
    knowsAbout: [
      "Web Application Security",
      "Vulnerability Disclosure",
      "Bugcrowd",
      "Vulnerability Research",
      "OSINT",
      "Network Penetration Testing",
    ],
    award: [
      "Hall of Fame VU Amsterdam",
      "Vulnerability Hall of Fame WHO (PBB)",
      "Hall of Fame Responsible Disclosure Utrecht University (UU.nl)",
      "Recognition for Security Vulnerability Disclosures (UiO-CERT, University of Oslo)",
      "Apresiasi VDP Pemkab Jombang, Pemkot Balikpapan, dan Pemprov DKI Jakarta",
    ],
    /* Kredensial diambil dari data sertifikat agar selalu sinkron dengan UI */
    hasCredential: certifications
      .filter((c) => c.credentialId && !["#", "-"].includes(c.credentialId))
      .map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.name,
        awardedBy: { "@type": "Organization", name: c.issuer },
        identifier: c.credentialId,
      })),
    sameAs: [
      "https://www.linkedin.com/in/jayysec",
      "https://medium.com/@gm.jayy",
      "https://github.com/GMJayy",
    ],
  };
}

/**
 * Wrapper ProfilePage: sinyal resmi ke Google bahwa halaman ini profil
 * persona (dokumen: https://developers.google.com/search/docs/appearance/profile-page).
 */
export function buildProfileLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/`,
    name: "Jayyid Jiddan As Sidiq | Cybersecurity Portfolio",
    inLanguage: "id",
    dateModified: "2026-12-18",
    mainEntity: buildPersonLd(),
  };
}
