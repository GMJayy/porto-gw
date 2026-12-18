/**
 * Pembuatan structured data JSON-LD (Person + ProfilePage) untuk ID & EN.
 */

import { getPortfolioData, type Locale } from "@/data/portfolio";

/** Domain kanonik (non-www, mengikuti redirect produksi). */
export const SITE_URL = "https://jayy.my.id";

function buildPersonLd(locale: Locale): Record<string, unknown> {
  const { disclosures, certifications } = getPortfolioData(locale);
  const isEn = locale === "en";

  const vdpCredentials = disclosures
    .filter((d) => d.credentialId && !["#", "-"].includes(d.credentialId))
    .map((d) => ({
      "@type": "EducationalOccupationalCredential",
      name: `${d.badge}: ${d.org}`,
      awardedBy: { "@type": "Organization", name: d.detail },
      identifier: d.credentialId,
    }));

  const certCredentials = certifications
    .filter((c) => c.credentialId && !["#", "-"].includes(c.credentialId))
    .map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.name,
      awardedBy: { "@type": "Organization", name: c.issuer },
      identifier: c.credentialId,
    }));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jayyid Jiddan As Sidiq",
    alternateName: "Jayy",
    url: isEn ? `${SITE_URL}/en/` : `${SITE_URL}/`,
    email: "mailto:researcher.jayy@gmail.com",
    jobTitle: "Cybersecurity Researcher",
    description: isEn
      ? "15-year-old independent cybersecurity researcher from Indonesia focusing on Web Application Security and Network Penetration Testing. Recognized by VU Amsterdam, WHO, Utrecht University (UU.nl), UiO-CERT, and Indonesian regional governments."
      : "Security researcher 15 tahun dari Indonesia, tertarik pada Web Application Security dan Network Penetration Testing. Aktif dalam program Vulnerability Disclosure melalui Bugcrowd dan VDP self-hosted; memperoleh apresiasi dari pemerintah RI, WHO, VU Amsterdam, Utrecht University (UU.nl), dan UiO-CERT.",
    image: [`${SITE_URL}/og-image.png?v=2`],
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
      "Vulnerability Hall of Fame WHO (UN)",
      "Hall of Fame Responsible Disclosure Utrecht University (UU.nl)",
      "Recognition for Security Vulnerability Disclosures (UiO-CERT, University of Oslo)",
      isEn
        ? "VDP Appreciation from Jombang Regency, Balikpapan City, and DKI Jakarta Provincial Governments"
        : "Apresiasi VDP Pemkab Jombang, Pemkot Balikpapan, dan Pemprov DKI Jakarta",
    ],
    hasCredential: [...vdpCredentials, ...certCredentials],
    sameAs: [
      "https://www.linkedin.com/in/jayysec",
      "https://medium.com/@gm.jayy",
      "https://github.com/GMJayy",
    ],
  };
}

export function buildProfileLd(locale: Locale = "id"): Record<string, unknown> {
  const isEn = locale === "en";
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: isEn ? `${SITE_URL}/en/` : `${SITE_URL}/`,
    name: "Jayyid Jiddan As Sidiq | Cybersecurity Portfolio",
    inLanguage: locale,
    dateModified: "2026-12-18",
    mainEntity: buildPersonLd(locale),
  };
}
