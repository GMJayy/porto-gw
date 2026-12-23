/**
 * ============================================================
 *  DATA PORTOFOLIO (ID & EN) - Jayyid Jiddan As Sidiq (@Jayy)
 * ============================================================
 *  Satu sumber kebenaran untuk halaman Bahasa Indonesia (/)
 *  dan Bahasa Inggris (/en/). Tanpa duplikasi antara
 *  Verified Disclosures & Impact dengan Sertifikasi & Kursus.
 */

export type Locale = "id" | "en";

export type CertCategory = "Sertifikasi" | "Kompetisi" | "Course";

export interface DisclosureEntry {
  org: string;
  detail: string;
  country: string;
  year: string;
  kind: "hall-of-fame" | "vdp-certificate";
  badge: string;
  /** Kosongkan atau "#" jika tidak ada tautan publik */
  url: string;
  credentialId?: string;
  /** Path gambar dokumen AVIF di /public/certs untuk pratinjau lightbox */
  imageUrl?: string;
  description: string;
  featured?: boolean;
  quote?: {
    text: string;
    source: string;
  };
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  credentialId: string;
  category: CertCategory;
  verified: boolean;
  verifyUrl: string;
  description: string;
  imageUrl?: string;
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
  icon: "svg" | "lucide";
  svgPath?: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface NavLink {
  id: string;
  label: string;
}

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

export const certCategories: Array<CertCategory | "Semua"> = [
  "Semua",
  "Sertifikasi",
  "Kompetisi",
  "Course",
];

export function getPortfolioData(locale: Locale) {
  const isEn = locale === "en";

  const profile = {
    name: "Jayyid Jiddan As Sidiq",
    handle: "Jayy",
    mediumHandle: "gm.jayy",
    age: 15,
    role: "Cybersecurity Researcher",
    location: "Indonesia",
    email: "researcher.jayy@gmail.com",
    cvUrl: "/cv/cv.pdf",
    cvFileName: "CV-Jayyid-Jiddan-As-Sidiq.pdf",
    tagline: isEn
      ? "At 15, I conduct independent security research across government and international Vulnerability Disclosure Programs, helping close security gaps before they are exploited."
      : "Berusia 15 tahun, saya melakukan riset independen pada program Vulnerability Disclosure pemerintah dan internasional, membantu menutup celah keamanan sebelum dieksploitasi oleh pihak yang tidak bertanggung jawab.",
    bio: isEn
      ? [
          "Hi, I am Jayyid Jiddan As Sidiq, 15. I focus on Cybersecurity, specifically Web Application Security and Network Penetration Testing.",
          "I actively perform independent research through Vulnerability Disclosure Programs (VDP) on platforms such as Bugcrowd as well as self-hosted programs run by government agencies and international organizations. My reports have earned official recognition and certificates from WHO, VU.nl, UU.nl, UiO.no, Pemkab Jombang, Pemkot Balikpapan, and Pemprov DKI Jakarta.",
          "I believe learning has no age limit. I keep refining my craft and stay open to technical discussions, research collaboration, and feedback from the security community.",
        ]
      : [
          "Hai, saya Jayyid Jiddan As Sidiq, 15 tahun. Saya tertarik pada dunia Cybersecurity, khususnya Web Application Security dan Network Penetration Testing.",
          "Saya aktif melakukan riset independen melalui program Vulnerability Disclosure (VDP) di platform seperti Bugcrowd serta program self-hosted, baik dari instansi pemerintah maupun organisasi internasional. Beberapa temuan saya telah memperoleh apresiasi berupa sertifikat dan pengakuan resmi, antara lain dari WHO, VU.nl, UU.nl, UiO.no, Pemerintah Kabupaten Jombang, Pemerintah Kota Balikpapan, dan Pemerintah Provinsi DKI Jakarta.",
          "Saya percaya bahwa belajar tidak mengenal batasan usia. Saya terus belajar, terbuka pada diskusi, kolaborasi, dan masukan dari siapa pun di bidang ini.",
        ],
    bioHighlights: isEn
      ? [
          "WHO",
          "VU.nl",
          "UU.nl",
          "UiO.no",
          "Pemkab Jombang",
          "Pemkot Balikpapan",
          "Pemprov DKI Jakarta",
        ]
      : [
          "Pemerintah Kabupaten Jombang",
          "Pemerintah Kota Balikpapan",
          "Pemerintah Provinsi DKI Jakarta",
          "WHO",
          "VU.nl",
          "UU.nl",
          "UiO.no",
        ],
  };

  const disclosures: DisclosureEntry[] = [
    {
      org: "VU Amsterdam",
      detail:
        "Vrije Universiteit Amsterdam, Security & Operations Control Center",
      country: isEn ? "Netherlands" : "Belanda",
      year: "2026",
      kind: "hall-of-fame",
      badge: "HALL OF FAME",
      url: "https://vu.nl/en/about-vu/more-about/security-and-operations-control-center",
      description: isEn
        ? "Listed on VU Amsterdam's official Hall of Fame as a vulnerability discoverer for Coordinated Vulnerability Disclosure contributions."
        : "Nama saya tercantum dalam Hall of Fame resmi VU Amsterdam sebagai vulnerability discoverer atas kontribusi Coordinated Vulnerability Disclosure.",
      featured: true,
      quote: {
        text: "If you wish, we will mention your name as a vulnerability discoverer in our hall of fame.",
        source: "VU Amsterdam, CVD Policy",
      },
    },
    {
      org: "WHO",
      detail: "World Health Organization, Vulnerability Hall of Fame",
      country: isEn ? "Switzerland" : "Swiss",
      year: "2026",
      kind: "hall-of-fame",
      badge: "HALL OF FAME",
      url: "https://www.who.int/about/cybersecurity/vulnerability-hall-of-fame/ethical-hacker-list",
      description: isEn
        ? "Listed on the World Health Organization (UN agency) Ethical Hacker List for a resolved Information Disclosure report, recorded October 3, 2026."
        : "Nama saya tercantum dalam Vulnerability Hall of Fame resmi World Health Organization (agensi PBB), Ethical Hacker List, atas laporan kerentanan Information Disclosure yang telah diselesaikan, tercatat 3 Oktober 2026.",
    },
    {
      org: "Utrecht University",
      detail:
        "UU.nl, Information and Technology Services (ITS), Responsible Disclosure",
      country: isEn ? "Netherlands" : "Belanda",
      year: "2026",
      kind: "hall-of-fame",
      badge: "HALL OF FAME",
      url: "https://www.uu.nl/en/organisation/information-and-technology-services-its/hall-of-fame-responsible-disclosure",
      description: isEn
        ? "Listed on Utrecht University's official Responsible Disclosure Hall of Fame (UU.nl) for reporting security vulnerabilities responsibly."
        : "Nama saya tercantum dalam Hall of Fame Responsible Disclosure resmi Utrecht University (UU.nl) atas pelaporan kerentanan keamanan secara bertanggung jawab.",
    },
    {
      org: "University of Oslo · UiO-CERT",
      detail: "Recognition for Security Vulnerability Disclosures",
      country: isEn ? "Norway" : "Norwegia",
      year: "2026",
      kind: "vdp-certificate",
      badge: isEn ? "OFFICIAL CERT" : "APRESIASI VDP",
      url: "#",
      credentialId: "-",
      imageUrl: "/certs/uio.avif",
      description: isEn
        ? "Official recognition from UiO-CERT for identifying and reporting security vulnerabilities across University of Oslo web services, November 30, 2026."
        : "Apresiasi resmi dari UiO-CERT atas identifikasi dan pelaporan sejumlah kerentanan pada layanan dan situs University of Oslo, 30 November 2026.",
    },
    {
      org: isEn ? "Jombang Regency Gov." : "Pemkab Jombang",
      detail: isEn
        ? "Communication and Informatics Office (Diskominfo)"
        : "Diskominfo Kab. Jombang",
      country: "Indonesia",
      year: "2026",
      kind: "vdp-certificate",
      badge: isEn ? "GOV VDP" : "APRESIASI VDP",
      url: "#",
      credentialId: "000.6/480/415.23/2026",
      imageUrl: "/certs/jombang.avif",
      description: isEn
        ? "Official VDP appreciation certificate for reporting security vulnerabilities on Jombang Regency electronic systems, digitally signed by BSrE BSSN."
        : "Apresiasi resmi atas pelaporan celah keamanan (security bug) pada sistem elektronik Kabupaten Jombang, ditandatangani elektronik oleh BSrE BSSN.",
    },
    {
      org: isEn ? "DKI Jakarta Provincial Gov." : "Pemprov DKI Jakarta",
      detail: isEn
        ? "Diskominfotik Province of DKI Jakarta"
        : "Diskominfotik Prov. DKI Jakarta",
      country: "Indonesia",
      year: "2026",
      kind: "vdp-certificate",
      badge: isEn ? "GOV VDP" : "APRESIASI VDP",
      url: "#",
      credentialId: "95/BUG/BSSA/VII/2026",
      imageUrl: "/certs/dki-jakarta.avif",
      description: isEn
        ? "Official appreciation for discovering and reporting vulnerabilities in DKI Jakarta Provincial Government electronic systems."
        : "Apresiasi resmi atas penemuan dan pelaporan kerentanan pada sistem elektronik Pemerintah Provinsi DKI Jakarta.",
    },
    {
      org: isEn ? "Balikpapan City Gov." : "Pemkot Balikpapan",
      detail: isEn
        ? "Communication and Informatics Office (Diskominfo)"
        : "Diskominfo Kota Balikpapan",
      country: "Indonesia",
      year: "2026",
      kind: "vdp-certificate",
      badge: isEn ? "GOV RVDP" : "APRESIASI RVDP",
      url: "#",
      credentialId: "-",
      imageUrl: "/certs/balikpapan.avif",
      description: isEn
        ? "Award for contribution to the Responsible Vulnerability Disclosure Program on Balikpapan's open data web application."
        : "Penghargaan atas dedikasi dan kontribusi dalam program Responsible Vulnerability Disclosure aplikasi web open data Balikpapan.",
    },
  ];

  const certifications: Certification[] = [
    {
      name: "Ethical Hacker",
      issuer: "Cisco Networking Academy",
      year: "2026",
      credentialId: "52525e25-a204-42c2-88f6-e628393e01ac",
      category: "Sertifikasi",
      verified: true,
      verifyUrl: "#",
      description: isEn
        ? "Student-level credential covering ethical hacking methodology, information gathering, vulnerability scanning, exploitation, and penetration testing reports."
        : "Student-level credential: metodologi ethical hacking, information gathering, vulnerability scanning, eksploitasi, hingga report penetration testing.",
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
      description: isEn
        ? "Passed the cybersecurity educator certification exam, validating structured security teaching and curriculum delivery."
        : "Lulus ujian sertifikasi edukator keamanan siber: kemampuan menyusun dan menyampaikan materi pembelajaran cybersecurity.",
      imageUrl: "/certs/ccep-redteam.avif",
    },
    {
      name: isEn
        ? "National CTF Participant: IONIC 2026 (Cyber Security)"
        : "Peserta CTF Nasional IONIC 2026 (Cyber Security)",
      issuer: "Politeknik Elektronika Negeri Surabaya (PENS)",
      year: "2026",
      credentialId: "1726/DST/PL14/HM.01.02.01/X/2026",
      category: "Kompetisi",
      verified: true,
      verifyUrl: "#",
      description: isEn
        ? "Certificate of appreciation as a Cyber Security category participant with team PPF (Pemuda Pencari Flag) at IoT and Networking Competition (IONIC) 2026, PENS Surabaya, November 14, 2026."
        : "Sertifikat penghargaan sebagai peserta kategori Cyber Security bersama tim PPF (Pemuda Pencari Flag) pada IoT and Networking Competition (IONIC) 2026 oleh Prodi Teknologi Rekayasa Internet PENS, Surabaya, 14 November 2026.",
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
      description: isEn
        ? "Linuxhackingid LMS completion certificate (December 11, 2026): hands-on penetration testing fundamentals validated by practical assessment."
        : "Sertifikat penyelesaian Linuxhackingid LMS (11 Desember 2026): dasar penetration testing praktis yang divalidasi melalui asesmen praktik.",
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
      description: isEn
        ? "Linuxhackingid LMS completion certificate (December 10, 2026): practical Nmap usage for network scanning and service enumeration."
        : "Sertifikat penyelesaian Linuxhackingid LMS (10 Desember 2026): penggunaan praktis Nmap untuk pemindaian jaringan dan enumerasi layanan bagi pemula.",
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
      description: isEn
        ? "Google Career Certificate course covering monitoring, incident detection, and incident response fundamentals for blue team operations."
        : "Google Career Certificate: monitoring, deteksi insiden, dan incident response sebagai fondasi blue team yang solid.",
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
      description: isEn
        ? "Linux foundations for security practitioners: system navigation, permissions, and command-line workflows (2 CEU hours)."
        : "Fondasi Linux untuk security: navigasi sistem, permission, dan command line (2 CEU hours).",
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
      description: isEn
        ? "Open-source intelligence data, tools, and methodologies used by defenders, researchers, and security teams."
        : "Data, tools, dan teknik OSINT, termasuk bagaimana informasi terbuka dimanfaatkan oleh defender, attacker, dan bisnis.",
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
      description: isEn
        ? 'Participation certificate for the national program "Building Ethical Hackers for a Safer Cyberspace", August 11-12, 2026.'
        : 'Sertifikat partisipasi program nasional "Building Ethical Hackers for a Safer Cyberspace", 11-12 Agustus 2026.',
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
      description: isEn
        ? 'TryHackMe "Downtime" event participation (October 27, 2026): investigating compromised networks through alert triage, threat hunting, forensics, and incident response.'
        : 'Partisipasi event TryHackMe "Downtime" (27 Oktober 2026): melacak aktivitas tidak wajar pada jaringan yang telah dikompromikan melalui alert triage, threat hunting, forensics, hingga incident response.',
      imageUrl: "/certs/thm-downtime.avif",
    },
  ];

  const skillGroups: SkillGroup[] = [
    {
      title: isEn ? "Security Testing" : "Pengujian Keamanan",
      skills: [
        "Web Application Penetration Testing",
        "Network Penetration Testing",
        "Bug Bounty Hunting",
        "Vulnerability Research",
        "Responsible Disclosure",
      ],
    },
    {
      title: isEn ? "Web Testing Tooling" : "Perangkat Pengujian Web",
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
      title: isEn
        ? "Networking, Systems & Automation"
        : "Jaringan, Sistem & Otomasi",
      skills: [
        "Nmap",
        "Metasploit Framework",
        "Linux",
        "Bash",
        isEn ? "Python (Basics)" : "Python (Dasar)",
      ],
    },
    {
      title: isEn ? "OSINT & Reconnaissance" : "OSINT & Pengintaian",
      skills: [
        "Google Dorking",
        "Subdomain Enumeration",
        "crt.sh",
        "crt.name",
        "Shodan",
      ],
    },
  ];

  const writeups: Writeup[] = [
    {
      title: isEn
        ? "VDP Writeup CVE-2026-42031: CKAN SQLi & Authorization Bypass on data.redacted.go.id"
        : "Writeup VDP CVE-2026-42031: CKAN SQLi & Authorization Bypass di data.redacted.go.id",
      platform: isEn ? "VDP · Indonesian Gov." : "VDP · Pemerintah RI",
      difficulty: "Medium",
      date: "Jul 2026",
      readTime: isEn ? "2 min" : "2 mnt",
      tags: isEn
        ? ["CVE-2026-42031", "CKAN", "SQLi", "Reproduction", "VDP"]
        : ["CVE-2026-42031", "CKAN", "SQLi", "Reproduksi", "VDP"],
      mediumUrl:
        "https://medium.com/@gm.jayy/writeup-vdp-cve-2026-42031-ckan-sqli-autherization-bypass-di-data-redaced-go-id-3fefd6f7bc3c",
    },
  ];

  const navLinks: NavLink[] = isEn
    ? [
        { id: "about", label: "About" },
        { id: "disclosures", label: "Disclosures" },
        { id: "certifications", label: "Certifications" },
        { id: "skills", label: "Skills" },
        { id: "writeups", label: "Writeups" },
        { id: "contact", label: "Contact" },
      ]
    : [
        { id: "about", label: "Tentang" },
        { id: "disclosures", label: "Disclosures" },
        { id: "certifications", label: "Sertifikasi" },
        { id: "skills", label: "Keahlian" },
        { id: "writeups", label: "Writeups" },
        { id: "contact", label: "Kontak" },
      ];

  const stats = [
    {
      value: String(disclosures.length),
      label: isEn ? "Verified Disclosures" : "Pengakuan VDP & HoF",
    },
    {
      value: String(certifications.length),
      label: isEn ? "Certs & Courses" : "Sertifikasi & Kursus",
    },
    {
      value: String(writeups.length),
      label: isEn ? (writeups.length === 1 ? "Public Writeup" : "Public Writeups") : "Writeup Publik",
    },
    {
      value: String(profile.age),
      label: isEn ? "Years Old" : "Tahun Usia",
    },
  ];

  const categoryLabels: Record<CertCategory | "Semua", string> = isEn
    ? {
        Semua: "All",
        Sertifikasi: "Certifications",
        Kompetisi: "Competitions",
        Course: "Courses",
      }
    : {
        Semua: "Semua",
        Sertifikasi: "Sertifikasi",
        Kompetisi: "Kompetisi",
        Course: "Course",
      };

  const ui = isEn
    ? {
        skipToContent: "Skip to main content",
        backToHome: "Back to home",
        mainNavLabel: "Main navigation",
        footerNavLabel: "Footer navigation",
        socialMediaLabel: "Social media",
        downloadCv: "Download CV",
        downloadShort: "CV",
        contactMe: "Contact Me",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        langSwitchLabel: "Switch language",
        heroBadge: `${profile.location} · open to collab`,
        heroPrimaryCta: "Verified Disclosures",
        heroSecondaryCta: "Read Writeups",
        heroCvCta: "View CV",
        heroCvAria: "View CV in a new tab",
        heroCardTitle: "Verified Impact",
        heroCardBadge: "VERIFIED",
        heroCardLink: "Explore all disclosures",
        heroGovDetail: "3 regional gov. VDP awards + UiO-CERT",
        aboutEyebrow: "About Me",
        aboutTitle: "Research grounded in real targets, reported responsibly.",
        aboutDesc:
          "My journey, research workflow, and core principles as an independent security researcher.",
        disclosuresEyebrow: "Verified Disclosures",
        disclosuresTitle: "Verified Disclosures & Impact.",
        disclosuresDesc:
          "All official Vulnerability Disclosure recognitions in one place: international Hall of Fame listings (VU Amsterdam, WHO, Utrecht University) alongside official VDP certificates from UiO-CERT and Indonesian government agencies.",
        disclosuresSubheading: "Official VDP Appreciation Certificates",
        viewOfficialPage: "View official page",
        openLink: "Open",
        openRecognitionAria: "Open recognition page for",
        certsEyebrow: "Certifications & Courses",
        certsTitle: "Certifications, competitions & courses.",
        certsDesc:
          "Structured technical foundations from industry credentials, national CTF competitions, and hands-on cybersecurity courses.",
        filterAria: "Filter certifications by category",
        verifiedLabel: "Verified",
        clickToZoom: "Click to inspect",
        zoomDocAria: "Inspect document",
        previewAlt: "Document preview for",
        verifyLabel: "Verify",
        verifyAria: "Verify credential",
        showAllPrefix: "Show all",
        showLess: "Show less",
        emptyCerts: "No items in this category yet.",
        modalCloseAria: "Close preview",
        modalLoadingAria: "Loading document image",
        modalError:
          'Failed to load document preview. Use "Open original image" below.',
        modalPrevAria: "Previous document",
        modalNextAria: "Next document",
        modalOpenOriginal: "Open original image",
        modalFullDocAlt: "Full document",
        skillsEyebrow: "Skills",
        skillsTitle: "Field-tested technical stack.",
        skillsDesc:
          "Built through structured training and proven on live targets across government and international Vulnerability Disclosure Programs.",
        writeupsEyebrow: "Medium Writeups",
        writeupsTitle: "Security research writeups on Medium.",
        writeupsDesc:
          "VDP and vulnerability research writeups, including public CVE reproductions against VDP targets, focused on root cause, impact, and remediation.",
        readWriteupAria: "Read writeup on Medium",
        readOnMedium: "Read on Medium",
        mediumFollowText:
          "More writeups are in progress. Follow my Medium profile for upcoming security research.",
        mediumProfileAria: "Open all articles on Medium profile",
        contactEyebrow: "Contact",
        contactTitle: "Want to discuss, collaborate, or say hello?",
        contactDesc:
          "I am open to security discussions, research collaborations, or responsible disclosure coordination. Feel free to reach out.",
        contactCardTitle: "Fast response via email",
        contactCardDesc:
          "For research inquiries, collaboration, or disclosure coordination, email me directly. I typically reply within 24 hours.",
        viewCv: "View CV",
        downloadPdf: "Download PDF",
      }
    : {
        skipToContent: "Lewati ke konten utama",
        backToHome: "Kembali ke beranda",
        mainNavLabel: "Navigasi utama",
        footerNavLabel: "Navigasi footer",
        socialMediaLabel: "Media sosial",
        downloadCv: "Unduh CV",
        downloadShort: "Unduh",
        contactMe: "Kontak Saya",
        openMenu: "Buka menu",
        closeMenu: "Tutup menu",
        langSwitchLabel: "Pilih bahasa",
        heroBadge: `${profile.location} · open to collab`,
        heroPrimaryCta: "Verified Disclosures",
        heroSecondaryCta: "Baca Writeups",
        heroCvCta: "Lihat CV",
        heroCvAria: "Lihat CV di tab baru",
        heroCardTitle: "Verified Impact",
        heroCardBadge: "TERVERIFIKASI",
        heroCardLink: "Lihat semua disclosure",
        heroGovDetail: "3 apresiasi VDP pemda RI + UiO-CERT",
        aboutEyebrow: "Tentang Saya",
        aboutTitle: "Riset berbasis target nyata, dilaporkan secara bertanggung jawab.",
        aboutDesc:
          "Perjalanan, filosofi kerja, dan nilai yang saya pegang sebagai security researcher.",
        disclosuresEyebrow: "Disclosure Resmi",
        disclosuresTitle: "Verified Disclosures & Impact.",
        disclosuresDesc:
          "Seluruh pengakuan resmi Vulnerability Disclosure dalam satu tempat: daftar Hall of Fame internasional (VU Amsterdam, WHO, Utrecht University) beserta sertifikat apresiasi VDP resmi dari UiO-CERT dan instansi pemerintah RI.",
        disclosuresSubheading: "Sertifikat Apresiasi VDP Resmi",
        viewOfficialPage: "Lihat halaman resmi",
        openLink: "Buka",
        openRecognitionAria: "Buka halaman pengakuan",
        certsEyebrow: "Sertifikasi & Kursus",
        certsTitle: "Sertifikasi, kompetisi & kursus.",
        certsDesc:
          "Fondasi teknis terstruktur dari sertifikasi keamanan, kompetisi CTF nasional, serta course praktik cybersecurity.",
        filterAria: "Filter sertifikat berdasarkan kategori",
        verifiedLabel: "Resmi",
        clickToZoom: "Klik untuk perbesar",
        zoomDocAria: "Perbesar dokumen",
        previewAlt: "Pratinjau dokumen",
        verifyLabel: "Verifikasi",
        verifyAria: "Verifikasi kredensial",
        showAllPrefix: "Tampilkan semua",
        showLess: "Tampilkan lebih sedikit",
        emptyCerts: "Belum ada sertifikat pada kategori ini.",
        modalCloseAria: "Tutup pratinjau",
        modalLoadingAria: "Memuat gambar dokumen",
        modalError:
          'Gagal memuat pratinjau dokumen. Gunakan tautan "Buka gambar asli" di bawah.',
        modalPrevAria: "Dokumen sebelumnya",
        modalNextAria: "Dokumen berikutnya",
        modalOpenOriginal: "Buka gambar asli",
        modalFullDocAlt: "Dokumen lengkap",
        skillsEyebrow: "Keahlian",
        skillsTitle: "Arsenal teknis yang teruji di lapangan.",
        skillsDesc:
          "Dibangun lewat kursus & sertifikasi terstruktur, lalu diuji langsung di lapangan: praktik nyata menguji target program Vulnerability Disclosure (VDP) pemerintah dan internasional.",
        writeupsEyebrow: "Writeup Medium",
        writeupsTitle: "Dokumentasi pengujian di Medium.",
        writeupsDesc:
          "Writeup VDP & pengujian keamanan, termasuk reproduksi CVE publik terhadap target VDP, ditulis agar pembaca memahami proses, dampak, dan mitigasinya.",
        readWriteupAria: "Baca writeup di Medium",
        readOnMedium: "Baca di Medium",
        mediumFollowText:
          "Writeup berikutnya sedang disiapkan. Ikuti profil Medium saya untuk riset keamanan selanjutnya.",
        mediumProfileAria: "Buka seluruh artikel di profil Medium",
        contactEyebrow: "Kontak",
        contactTitle: "Mau diskusi, kolaborasi, atau sekadar menyapa?",
        contactDesc:
          "Saya terbuka untuk berdiskusi, berkolaborasi, atau belajar dari siapa saja di bidang keamanan siber. Jangan ragu untuk terhubung!",
        contactCardTitle: "Respons cepat lewat email",
        contactCardDesc:
          "Untuk permintaan diskusi, kolaborasi riset, atau koordinasi disclosure, kirim email langsung. Saya biasanya membalas dalam 1x24 jam.",
        viewCv: "Lihat CV",
        downloadPdf: "Unduh PDF",
      };

  const meta = isEn
    ? {
        title: "Jayyid Jiddan As Sidiq | Cybersecurity Portfolio",
        siteName: "Jayyid Jiddan As Sidiq Portfolio",
        ogLocale: "en_US",
        ogLocaleAlt: "id_ID",
        description:
          "Jayyid Jiddan As Sidiq (15), cybersecurity researcher: Web Application Security, Network Pentesting, VDP Bugcrowd. Recognized by WHO, VU.nl, UU.nl, UiO.no.",
        socialDescription:
          "15-year-old cybersecurity researcher focused on Web Application Security & Network Pentesting. Recognized by VU Amsterdam, WHO, Utrecht University (UU.nl), UiO-CERT, and Indonesian Gov.",
        ogAlt:
          "Jayyid Jiddan As Sidiq Portfolio: Cybersecurity Researcher, Web Application Security, VDP, and Hall of Fame at VU Amsterdam, WHO, and Utrecht University (UU.nl)",
      }
    : {
        title: "Jayyid Jiddan As Sidiq | Cybersecurity Portfolio",
        siteName: "Portofolio Jayyid Jiddan As Sidiq",
        ogLocale: "id_ID",
        ogLocaleAlt: "en_US",
        description:
          "Jayyid Jiddan As Sidiq (15), security researcher: Web Application Security, Network Penetration Testing, VDP Bugcrowd. Apresiasi WHO, VU.nl, UU.nl, UiO.no.",
        socialDescription:
          "Security researcher 15 tahun, fokus Web Application Security & Network Penetration Testing. Aktif di VDP Bugcrowd; apresiasi VU Amsterdam, WHO, UU.nl, UiO.no, dan pemerintah RI.",
        ogAlt:
          "Portofolio Jayyid Jiddan As Sidiq: Cybersecurity Researcher, Web Application Security, VDP, serta Hall of Fame VU Amsterdam, WHO, dan Utrecht University (UU.nl)",
      };

  return {
    locale,
    profile,
    disclosures,
    certifications,
    skillGroups,
    writeups,
    navLinks,
    stats,
    categoryLabels,
    socials,
    ui,
    meta,
  };
}
