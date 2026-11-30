/**
 * ============================================================
 *  DATA PORTOFOLIO — Jayyid Jiddan As Sidiq (@Jayy)
 * ============================================================
 *  Semua teks, sertifikasi, hall of fame, dan writeup yang
 *  tampil di website diambil dari file ini. Edit nilai di
 *  sini tanpa perlu menyentuh kode komponen.
 */

export type CertCategory = "VDP" | "Sertifikasi" | "Course";

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  credentialId: string;
  category: CertCategory;
  verified: boolean;
  /** Kosongkan atau isi "#" jika tidak ada tautan verifikasi publik */
  verifyUrl: string;
  description: string;
  /** Path gambar dokumen (WebP) di /public/certs untuk fitur "Lihat Sertifikat" */
  imageUrl?: string;
}

export interface HallOfFameEntry {
  org: string;
  detail: string;
  country: string;
  year: string;
  url: string;
  description: string;
  featured?: boolean;
}

export interface Writeup {
  title: string;
  platform: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Insane";
  date: string;
  readTime: string;
  excerpt?: string;
  tags: string[];
  mediumUrl: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  /** "svg" memakai path brand di komponen, "lucide" memakai ikon Mail */
  icon: "svg" | "lucide";
  svgPath?: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

/* ---------- PROFIL ---------- */

export const profile = {
  name: "Jayyid Jiddan As Sidiq",
  handle: "Jayy",
  mediumHandle: "gm.jayy",
  age: 15,
  roles: [
    "Security Researcher",
    "Ethical Hacker",
    "Responsible Disclosure Enthusiast",
  ],
  tagline:
    "Berusia 15 tahun, saya melakukan riset independen pada program Vulnerability Disclosure pemerintah dan internasional, membantu menutup celah keamanan sebelum dieksploitasi oleh pihak yang tidak bertanggung jawab.",
  location: "Indonesia",
  email: "jayy.whitehat@gmail.com",
  bio: [
    "Hi! Saya Jayyid Jiddan As Sidiq, 15 tahun. Saya security researcher yang fokus pada Web Application Security dan pengujian program Vulnerability Disclosure (VDP) pemerintah maupun internasional.",
    "Perjalanan saya tidak linear. Dulu saya belajar secara otodidak yang on-off — jujur, banyak mencoba tools tanpa fondasi yang kuat. Titik baliknya di 2026: saya mulai serius mengambil kursus dan sertifikasi terstruktur, mengerjakan proyek riset yang benar-benar nyata, dan mendokumentasikan setiap prosesnya.",
    "Saat ini saya melakukan riset independen di program VDP melalui Bugcrown maupun program self-hosted. Karya saya mendapat apresiasi dari Pemkab Jombang, Pemkot Balikpapan, dan Pemprov DKI Jakarta; nama saya tercantum di Hall of Fame VU Amsterdam dan World Health Organization (PBB); serta saya berkontribusi dalam riset kerentanan di SBA.gov bersama rekan.",
    "Saya percaya belajar tidak mengenal batasan usia, dan titik awal tidak menentukan — konsistensi yang menentukan. Saya terbuka untuk diskusi, mentoring, dan kolaborasi. Jangan ragu untuk terhubung!",
  ],
};

/* Statistik hero dihitung otomatis dari data di atas agar selalu konsisten. */
export function getStats() {
  return [
    { value: String(certifications.length), label: "Sertifikat & Apresiasi" },
    { value: String(writeups.length), label: "Writeup Publik" },
    { value: String(hallOfFame.length), label: "Pengakuan Resmi" },
    { value: String(profile.age), label: "Tahun Usia" },
  ];
}

/* ---------- KEAHLIAN ---------- */

export const skillGroups: SkillGroup[] = [
  {
    title: "Web Application Security",
    skills: [
      "OWASP Top 10",
      "SQL Injection",
      "Authorization Bypass",
      "IDOR",
      "Burp Suite",
      "Manual Testing",
    ],
  },
  {
    title: "Network Pentesting (Basic)",
    skills: [
      "Nmap",
      "Service Enumeration",
      "Vulnerability Scanning",
      "Linux",
      "Basic Exploitation",
      "Reporting",
    ],
  },
  {
    title: "OSINT & Reconnaissance",
    skills: [
      "Google Dorking",
      "Subdomain Enumeration",
      "Wayback Machine",
      "Shodan",
      "OSINT Framework",
      "Footprinting",
    ],
  },
  {
    title: "Tools & Dokumentasi",
    skills: [
      "sqlmap",
      "ffuf",
      "dirsearch",
      "Postman",
      "Python (Dasar)",
      "Report Writing",
    ],
  },
];

/* ---------- SERTIFIKAT & APRESIASI ---------- */

export const certifications: Certification[] = [
  {
    name: "Sertifikat Apresiasi VDP",
    issuer: "Diskominfo Kab. Jombang",
    year: "2026",
    credentialId: "000.6/480/415.23/2026",
    category: "VDP",
    verified: true,
    verifyUrl: "#",
    description:
      "Apresiasi resmi atas pelaporan celah keamanan (security bug) pada sistem elektronik Kabupaten Jombang, ditandatangani elektronik oleh BSrE BSSN.",
    imageUrl: "/certs/jombang.webp",
  },
  {
    name: "Sertifikat Apresiasi VDP",
    issuer: "Diskominfotik Prov. DKI Jakarta",
    year: "2026",
    credentialId: "95/BUG/BSSA/VII/2026",
    category: "VDP",
    verified: true,
    verifyUrl: "#",
    description:
      "Apresiasi atas penemuan dan pelaporan kerentanan pada sistem elektronik Pemerintah Provinsi DKI Jakarta.",
    imageUrl: "/certs/dki-jakarta.webp",
  },
  {
    name: "Sertifikat Apresiasi RVDP",
    issuer: "Diskominfo Kota Balikpapan",
    year: "2026",
    credentialId: "-",
    category: "VDP",
    verified: true,
    verifyUrl: "#",
    description:
      "Penghargaan atas dedikasi dan kontribusi dalam program Responsible Vulnerability Disclosure aplikasi web open data Balikpapan.",
    imageUrl: "/certs/balikpapan.webp",
  },
  {
    /* Kontribusi riset — BUKAN pengakuan pribadi: laporan disampaikan
       rekan sehingga acknowledgment SBA diberikan kepada beliau.
       verified: false → kartu tampil tanpa badge "Resmi". */
    name: "Kontribusi Riset VDP",
    issuer: "U.S. Small Business Administration",
    year: "2026",
    credentialId: "-",
    category: "VDP",
    verified: false,
    verifyUrl: "#",
    description:
      "Menemukan kerentanan di SBA.gov bersama rekan riset melalui Bugcrown. Laporan disampaikan oleh rekan, sehingga ucapan terima kasih resmi dari SBA diterima oleh beliau — saya berkontribusi dalam identifikasi dan verifikasi temuan.",
  },
  {
    name: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    year: "2026",
    credentialId: "52525e25-a204-42c2-88f6-e628393e01ac",
    category: "Sertifikasi",
    verified: true,
    verifyUrl: "#",
    description:
      "Student-level credential: metodologi ethical hacking, information gathering, vulnerability scanning, eksploitasi, hingga report penetration testing.",
    imageUrl: "/certs/cisco-ethical-hacker.webp",
  },
  {
    name: "Certified Cybersecurity Educator Professional (CCEP)",
    issuer: "Red Team Leaders",
    year: "2026",
    credentialId: "dda8d4d4d48eb14b",
    category: "Sertifikasi",
    verified: true,
    verifyUrl:
      "https://courses.redteamleaders.com/exam-completion/dda8d4d4d48eb14b",
    description:
      "Lulus ujian sertifikasi edukator keamanan siber: kemampuan menyusun dan menyampaikan materi pembelajaran cybersecurity.",
    imageUrl: "/certs/ccep-redteam.webp",
  },
  {
    name: "Sound the Alarm: Detection and Response",
    issuer: "Google · Coursera",
    year: "2026",
    credentialId: "BVYY9Z1EZRBO",
    category: "Course",
    verified: true,
    verifyUrl: "https://coursera.org/verify/BVYY9Z1EZRBO",
    description:
      "Google Career Certificate: monitoring, deteksi insiden, dan incident response — fondasi blue team yang solid.",
    imageUrl: "/certs/coursera-sound-the-alarm.webp",
  },
  {
    name: "Linux 100: Fundamentals",
    issuer: "TCM Security",
    year: "2026",
    credentialId: "djYwNzExNS0zMjM",
    category: "Course",
    verified: true,
    verifyUrl: "#",
    description:
      "Fondasi Linux untuk security: navigasi sistem, permission, dan command line (2 CEU hours).",
    imageUrl: "/certs/tcm-linux-100.webp",
  },
  {
    name: "Introduction to OSINT",
    issuer: "Centri",
    year: "2026",
    credentialId: "965163142",
    category: "Course",
    verified: true,
    verifyUrl: "#",
    description:
      "Data, tools, dan teknik OSINT, termasuk bagaimana informasi terbuka dimanfaatkan oleh defender, attacker, dan bisnis.",
    imageUrl: "/certs/centri-osint.webp",
  },
  {
    name: "Webinar VVIP: Building Ethical Hackers",
    issuer: "BSSN · PERISAI",
    year: "2026",
    credentialId: "-",
    category: "Course",
    verified: true,
    verifyUrl: "#",
    description:
      'Sertifikat partisipasi program nasional "Building Ethical Hackers for a Safer Cyberspace", 11–12 Agustus 2026.',
    imageUrl: "/certs/bssn-webinar.webp",
  },
  {
    name: "Downtime — Certificate of Participation",
    issuer: "TryHackMe",
    year: "2026",
    credentialId: "THM-HNCH7UM1VD",
    category: "Course",
    verified: true,
    verifyUrl: "#",
    description:
      'Partisipasi event TryHackMe "Downtime" (27 Oktober 2026): melacak aktivitas tidak wajar pada jaringan yang telah dikompromikan — alert triage, threat hunting, forensics, hingga incident response.',
    imageUrl: "/certs/thm-downtime.webp",
  },
];

export const certCategories: Array<CertCategory | "Semua"> = [
  "Semua",
  "VDP",
  "Sertifikasi",
  "Course",
];

/* ---------- HALL OF FAME & PENGAKUAN ---------- */
/* Hanya instansi yang benar-benar mencantumkan nama / memberi apresiasi
   tertulis kepada saya. Kontribusi riset SBA.gov dipindah ke kartu
   sertifikasi (bukan di sini) agar klaim tetap jujur. */

export const hallOfFame: HallOfFameEntry[] = [
  {
    org: "VU Amsterdam",
    detail: "Vrije Universiteit Amsterdam, Security & Operations Control Center",
    country: "Belanda",
    year: "2026",
    url: "https://vu.nl/en/about-vu/more-about/security-and-operations-control-center",
    description:
      "Nama saya tercantum dalam Hall of Fame resmi VU Amsterdam sebagai vulnerability discoverer atas kontribusi Coordinated Vulnerability Disclosure.",
    featured: true,
  },
  {
    org: "WHO",
    detail: "World Health Organization — Vulnerability Hall of Fame",
    country: "Swiss",
    year: "2026",
    url: "https://www.who.int/about/cybersecurity/vulnerability-hall-of-fame/ethical-hacker-list",
    description:
      "Nama saya tercantum dalam Vulnerability Hall of Fame resmi World Health Organization (agensi PBB) — Ethical Hacker List — atas laporan kerentanan Information Disclosure yang telah diselesaikan, tercatat 3 Oktober 2026.",
  },
  {
    org: "Pemkab Jombang",
    detail: "Dinas Komunikasi dan Informatika",
    country: "Indonesia",
    year: "2026",
    url: "#",
    description:
      "Sertifikat apresiasi VDP atas pelaporan celah keamanan sistem elektronik daerah, ditandatangani elektronik BSrE BSSN.",
  },
  {
    org: "Pemprov DKI Jakarta",
    detail: "Diskominfotik Provinsi DKI Jakarta",
    country: "Indonesia",
    year: "2026",
    url: "#",
    description:
      "Apresiasi resmi atas penemuan dan pelaporan kerentanan sistem elektronik Pemerintah Provinsi DKI Jakarta.",
  },
  {
    org: "Pemkot Balikpapan",
    detail: "Dinas Komunikasi dan Informatika",
    country: "Indonesia",
    year: "2026",
    url: "#",
    description:
      "Penghargaan program Responsible Vulnerability Disclosure pada aplikasi web open data Balikpapan.",
  },
];

/* ---------- MEDIUM WRITEUPS ---------- */

export const writeups: Writeup[] = [
  {
    title:
      "Writeup VDP CVE-2026-42031: CKAN SQLi & Authorization Bypass di data.redacted.go.id",
    platform: "VDP · Pemerintah RI",
    difficulty: "Medium",
    date: "Jul 2026",
    readTime: "2 mnt",
    tags: ["CVE-2026-42031", "CKAN", "SQLi", "Reproduksi", "VDP"],
    /* URL asli artikel Medium — slug-nya mengikuti judul saat artikel
       dipublikasikan, jadi sengaja tidak diubah agar tautan tetap valid. */
    mediumUrl:
      "https://medium.com/@gm.jayy/writeup-vdp-cve-2026-42031-ckan-sqli-autherization-bypass-di-data-redaced-go-id-3fefd6f7bc3c",
  },
];

/* ---------- SOSIAL & KONTAK ---------- */

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    handle: "GMJayy",
    url: "https://github.com/GMJayy",
    icon: "svg",
    svgPath:
      "M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.66.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.2.67.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z",
  },
  {
    label: "LinkedIn",
    handle: "in/jayyidjiddanassidiq",
    url: "https://www.linkedin.com/in/jayyidjiddanassidiq",
    icon: "svg",
    svgPath:
      "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z",
  },
  {
    label: "Medium",
    handle: "@gm.jayy",
    url: "https://medium.com/@gm.jayy",
    icon: "svg",
    svgPath:
      "M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42S20.96 8.46 20.96 12ZM24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12Z",
  },
  {
    label: "Email",
    handle: "jayy.whitehat@gmail.com",
    url: "mailto:jayy.whitehat@gmail.com",
    icon: "lucide",
  },
];

/* ---------- NAVIGASI ---------- */

export const navLinks = [
  { id: "home", label: "Beranda" },
  { id: "about", label: "Tentang" },
  { id: "skills", label: "Keahlian" },
  { id: "certifications", label: "Sertifikat" },
  { id: "hall-of-fame", label: "Hall of Fame" },
  { id: "writeups", label: "Writeups" },
  { id: "contact", label: "Kontak" },
];
