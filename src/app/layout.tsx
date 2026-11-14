import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { certifications } from "@/lib/portfolio-data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Domain kanonik — dipakai metadataBase, sitemap, dan robots. */
export const SITE_URL = "https://www.jayy.my.id";

/** Structured data Person untuk hasil pencarian & pengetahuan Google. */
const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jayyid Jiddan As Sidiq",
  alternateName: "gm.jayy",
  url: `${SITE_URL}/`,
  email: "mailto:jayy.whitehat@gmail.com",
  jobTitle: "Security Researcher",
  description:
    "Security researcher 15 tahun, fokus Web Application Security dan program Vulnerability Disclosure (VDP) pemerintah serta internasional.",
  image: [`${SITE_URL}/og-image.png`],
  nationality: { "@type": "Country", name: "Indonesia" },
  knowsAbout: [
    "Web Application Security",
    "Vulnerability Disclosure",
    "OWASP Top 10",
    "OSINT",
    "Network Penetration Testing",
  ],
  award: [
    "Hall of Fame VU Amsterdam",
    "Vulnerability Hall of Fame WHO (PBB)",
    "Pengakuan VDP SBA.gov",
  ],
  /* Kredensial diambil dari data sertifikat agar selalu sinkron dengan UI */
  hasCredential: certifications.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: c.name,
    awardedBy: { "@type": "Organization", name: c.issuer },
    ...(c.credentialId && c.credentialId !== "#"
      ? { identifier: c.credentialId }
      : {}),
  })),
  sameAs: [
    "https://www.linkedin.com/in/jayyidjiddanassidiq",
    "https://medium.com/@gm.jayy",
    "https://github.com/GMJayy",
  ],
};

/**
 * Wrapper ProfilePage — sinyal resmi ke Google bahwa halaman ini profil
 * persona (dokumen: https://developers.google.com/search/docs/appearance/profile-page).
 */
const profileLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/`,
  name: "Jayyid Jiddan As Sidiq | Cybersecurity Portfolio",
  inLanguage: "id",
  mainEntity: personLd,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Jayyid Jiddan As Sidiq | Cybersecurity Portfolio",
  /* ≤160 karakter agar tidak terpotong di SERP */
  description:
    "Portofolio Jayyid Jiddan As Sidiq (15 tahun), Security Researcher VDP. Hall of Fame VU Amsterdam, WHO (PBB), SBA.gov, dan writeup CVE-2026-42031.",
  keywords: [
    "cybersecurity",
    "portfolio",
    "security researcher",
    "VDP",
    "vulnerability disclosure",
    "CVE-2026-42031",
    "CKAN",
    "writeup",
    "medium",
    "hall of fame",
    "VU Amsterdam",
    "WHO",
    "World Health Organization",
    "SBA.gov",
    "LinkedIn",
    "Jayyid",
  ],
  authors: [{ name: "Jayyid Jiddan As Sidiq" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  /* Slot verifikasi Search Console / Bing via env Vercel (kosong = tanpa meta). */
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } }
      : {}),
  },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Jayyid Jiddan As Sidiq | Cybersecurity Portfolio",
    description:
      "Security Researcher 15 tahun, Web App Security & VDP. CVE-2026-42031, apresiasi pemerintah, serta Hall of Fame VU Amsterdam, WHO (PBB), dan SBA.gov.",
    url: "/",
    siteName: "Portofolio Jayyid Jiddan As Sidiq",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Portofolio Jayyid Jiddan As Sidiq — Security Researcher, Hall of Fame VU Amsterdam, WHO, SBA.gov",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jayyid Jiddan As Sidiq | Cybersecurity Portfolio",
    description:
      "Security Researcher 15 tahun, Web App Security & VDP. Hall of Fame VU Amsterdam, WHO (PBB), dan SBA.gov.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1512",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {/* Tanpa JS: animasi reveal dimatikan agar semua konten tetap terlihat */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {/* Structured data (JSON-LD) untuk mesin pencari */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profileLd) }}
        />
        {children}
      </body>
    </html>
  );
}
