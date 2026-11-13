import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jayyid Jiddan As Sidiq | Cybersecurity Portfolio",
  description:
    "Portofolio Jayyid (15 tahun), Security Researcher Web Application Security & VDP. CVE-2026-42031, apresiasi resmi pemerintah (Jombang, Balikpapan, DKI Jakarta), partisipasi disclosure SBA.gov, serta Hall of Fame VU Amsterdam & WHO (PBB).",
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
  openGraph: {
    title: "Jayyid Jiddan As Sidiq | Cybersecurity Portfolio",
    description:
      "Security Researcher 15 tahun, Web App Security & VDP. CVE-2026-42031, apresiasi pemerintah, serta Hall of Fame VU Amsterdam, WHO (PBB), dan SBA.gov.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Jayyid Jiddan As Sidiq | Cybersecurity Portfolio",
    description:
      "Security Researcher 15 tahun, Web App Security & VDP. CVE-2026-42031, apresiasi pemerintah, serta Hall of Fame VU Amsterdam, WHO (PBB), dan SBA.gov.",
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
        {children}
      </body>
    </html>
  );
}
