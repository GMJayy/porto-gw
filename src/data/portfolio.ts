/**
 * ============================================================
 *  DATA PORTOFOLIO - Jayyid Jiddan As Sidiq (@Jayy)
 * ============================================================
 *  Semua teks, sertifikasi, hall of fame, dan writeup yang
 *  tampil di website diambil dari file ini. Edit nilai di
 *  sini tanpa perlu menyentuh kode komponen.
 */

export type CertCategory = "VDP" | "Sertifikasi" | "Kompetisi" | "Course";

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
  /** Path gambar dokumen (AVIF) di /public/certs untuk fitur "Lihat Sertifikat" */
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
  role: "Cybersecurity Researcher",
  tagline:
    "Berusia 15 tahun, saya melakukan riset independen pada program Vulnerability Disclosure pemerintah dan internasional, membantu menutup celah keamanan sebelum dieksploitasi oleh pihak yang tidak bertanggung jawab.",
  location: "Indonesia",
  email: "researcher.jayy@gmail.com",
  cvUrl: "/cv/cv.pdf",
  cvFileName: "CV-Jayyid-Jiddan-As-Sidiq.pdf",
  bio: [
    "Hai, saya Jayyid Jiddan As Sidiq, 15 tahun. Saya tertarik pada dunia Cybersecurity, khususnya Web Application Security dan Network Penetration Testing.",
    "Saya aktif melakukan riset independen melalui program Vulnerability Disclosure (VDP) di platform seperti Bugcrowd serta program self-hosted, baik dari instansi pemerintah maupun organisasi internasional. Beberapa temuan saya telah memperoleh apresiasi berupa sertifikat dan pengakuan resmi, antara lain dari Pemerintah Kabupaten Jombang, Pemerintah Kota Balikpapan, Pemerintah Provinsi DKI Jakarta, WHO, VU.nl, UU.nl, dan UiO.no.",
    "Saya percaya bahwa belajar tidak mengenal batasan usia. Saya terus belajar, terbuka pada diskusi, kolaborasi, dan masukan dari siapa pun di bidang ini.",
  ],
};

/* Statistik hero dihitung otomatis dari data di atas agar selalu konsisten. */
export function getStats() {
  return [
    { value: String(certifications.length), label: "Sertifikat & Apresiasi" },
    { value: String(writeups.length), label: "Writeup Publik" },
    { value: String(hallOfFame.length), label: "Pengakuan & Apresiasi" },
    { value: String(profile.age), label: "Tahun Usia" },
  ];
}

/* ---------- KEAHLIAN ---------- */

export const skillGroups: SkillGroup[] = [
  {
    title: "Pengujian Keamanan",
    skills: [
      "Web Application Penetration Testing",
      "Network Penetration Testing",
      "Bug Bounty Hunting",
      "Vulnerability Research",
      "Responsible Disclosure",
    ],
  },
  {
    title: "Perangkat Pengujian Web",
    skills: [
      "Caido",
      "nuclei",
      "WPScan",
      "feroxbuster",
      "subfinder",
      "httpx",
      "sqlmap",
      "cURL",
    ],
  },
  {
    title: "Jaringan, Sistem & Otomasi",
    skills: ["Nmap", "Metasploit Framework", "Linux", "Bash", "Python (Dasar)"],
  },
  {
    title: "OSINT & Pengintaian",
    skills: [
      "Google Dorking",
      "Subdomain Enumeration",
      "crt.sh",
      "crt.name",
      "Shodan",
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
    imageUrl: "/certs/jombang.avif",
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
    imageUrl: "/certs/dki-jakarta.avif",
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
    imageUrl: "/certs/balikpapan.avif",
  },
  {
    name: "Recognition for Security Vulnerability Disclosures",
    issuer: "University of Oslo · UiO-CERT",
    year: "2026",
    credentialId: "-",
    category: "VDP",
    verified: true,
    verifyUrl: "#",
    description:
      "Apresiasi resmi dari UiO-CERT atas identifikasi dan pelaporan sejumlah kerentanan pada layanan dan situs University of Oslo, 30 November 2026.",
    imageUrl: "/certs/uio.avif",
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
    imageUrl: "/certs/cisco-ethical-hacker.avif",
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
    imageUrl: "/certs/ccep-redteam.avif",
  },
  {
    name: "Peserta CTF Nasional IONIC 2026 (Cyber Security)",
    issuer: "Politeknik Elektronika Negeri Surabaya (PENS)",
    year: "2026",
    credentialId: "1726/DST/PL14/HM.01.02.01/X/2026",
    category: "Kompetisi",
    verified: true,
    verifyUrl: "#",
    description:
      "Sertifikat penghargaan sebagai peserta kategori Cyber Security bersama tim PPF (Pemuda Pencari Flag) pada IoT and Networking Competition (IONIC) 2026 oleh Prodi Teknologi Rekayasa Internet PENS, Surabaya, 14 November 2026.",
    imageUrl: "/certs/ionic-2026-ctf.avif",
  },
  {
    name: "Practical Basic Penetration Testing",
    issuer: "Linuxhackingid",
    year: "2026",
    credentialId: "LMS-2026-7A13DKZAT01K",
    category: "Course",
    verified: true,
    verifyUrl:
      "https://lms.linuxhackingid.com/verify/LMS-2026-7A13DKZAT01K",
    description:
      "Sertifikat penyelesaian Linuxhackingid LMS (11 Desember 2026): dasar penetration testing praktis yang divalidasi melalui asesmen praktik.",
    imageUrl: "/certs/linuxhackingid-pbpt.avif",
  },
  {
    name: "Practical Nmap Hacking For Beginner",
    issuer: "Linuxhackingid",
    year: "2026",
    credentialId: "LMS-2026-DESQT8CSPZ21",
    category: "Course",
    verified: true,
    verifyUrl:
      "https://lms.linuxhackingid.com/verify/LMS-2026-DESQT8CSPZ21",
    description:
      "Sertifikat penyelesaian Linuxhackingid LMS (10 Desember 2026): penggunaan praktis Nmap untuk pemindaian jaringan dan enumerasi layanan bagi pemula.",
    imageUrl: "/certs/linuxhackingid-nmap.avif",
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
      "Google Career Certificate: monitoring, deteksi insiden, dan incident response sebagai fondasi blue team yang solid.",
    imageUrl: "/certs/coursera-sound-the-alarm.avif",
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
    imageUrl: "/certs/tcm-linux-100.avif",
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
    imageUrl: "/certs/centri-osint.avif",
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
    imageUrl: "/certs/bssn-webinar.avif",
  },
  {
    name: "Downtime: Certificate of Participation",
    issuer: "TryHackMe",
    year: "2026",
    credentialId: "THM-HNCH7UM1VD",
    category: "Course",
    verified: true,
    verifyUrl: "#",
    description:
      'Partisipasi event TryHackMe "Downtime" (27 Oktober 2026): melacak aktivitas tidak wajar pada jaringan yang telah dikompromikan melalui alert triage, threat hunting, forensics, hingga incident response.',
    imageUrl: "/certs/thm-downtime.avif",
  },
];

export const certCategories: Array<CertCategory | "Semua"> = [
  "Semua",
  "VDP",
  "Sertifikasi",
  "Kompetisi",
  "Course",
];

/* ---------- HALL OF FAME & PENGAKUAN ---------- */
/* Hanya instansi yang benar-benar mencantumkan nama / memberi apresiasi
   tertulis kepada saya. */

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
    detail: "World Health Organization, Vulnerability Hall of Fame",
    country: "Swiss",
    year: "2026",
    url: "https://www.who.int/about/cybersecurity/vulnerability-hall-of-fame/ethical-hacker-list",
    description:
      "Nama saya tercantum dalam Vulnerability Hall of Fame resmi World Health Organization (agensi PBB), Ethical Hacker List, atas laporan kerentanan Information Disclosure yang telah diselesaikan, tercatat 3 Oktober 2026.",
  },
  {
    org: "Utrecht University",
    detail: "UU.nl, Information and Technology Services (ITS), Responsible Disclosure",
    country: "Belanda",
    year: "2026",
    url: "https://www.uu.nl/en/organisation/information-and-technology-services-its/hall-of-fame-responsible-disclosure",
    description:
      "Nama saya tercantum dalam Hall of Fame Responsible Disclosure resmi Utrecht University (UU.nl) atas pelaporan kerentanan keamanan secara bertanggung jawab.",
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
    /* URL asli artikel Medium: slug-nya mengikuti judul saat artikel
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
    handle: "in/jayysec",
    url: "https://www.linkedin.com/in/jayysec",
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
    handle: "researcher.jayy@gmail.com",
    url: "mailto:researcher.jayy@gmail.com",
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
