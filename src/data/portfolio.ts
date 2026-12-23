export interface NavItem {
  label: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  heading: string;
  role: string;
  company?: string;
  timeline: string;
  team: number;
  contract: string;
  logo: string;
  isCurrent?: boolean;
  summary: string;
  highlights: string[];
  techStack: string[];
  projectId?: string;
  projectPlatform?: ProjectPlatform;
}

export interface SpeakerGallery {
  label: string;
  images: string[];
}

export interface SpeakerSession {
  id: string;
  title: string;
  location: string;
  jenjang: string;
  topic: string;
  summary: string;
  description?: string[];
  hashtags?: string[];
  galleries: SpeakerGallery[];
  hideSocialLinks?: boolean;
}

export type CertificateGroupId =
  | 'msib'
  | 'frontend'
  | 'javascript-backend'
  | 'foundations'
  | 'language';

export interface CertificateGroup {
  id: CertificateGroupId;
  heading: string;
  description: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  group: CertificateGroupId;
  summary: string;
  fileUrl?: string;
  fileName?: string;
  credentialId?: string;
  credentialUrl?: string;
}

export type ProjectPlatform = 'website' | 'android';

export interface ProjectSlide {
  title: string;
  stage?: string;
  description: string;
  image?: string;
  collageImages?: string[];
  collageMoreCount?: number;
  collageMoreLabel?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  logo?: string;
  platform: ProjectPlatform;
  category: string;
  year: string;
  sdlc: string;
  company?: string;
  tagline?: string;
  summary: string;
  details?: string[];
  highlightsHeading?: string;
  highlights: string[];
  closingNote?: string;
  techStack: string[];
  previewImage?: string;
  repoUrl?: string;
  liveUrl?: string;
  slides: ProjectSlide[];
}

export interface ProcessStep {
  id: number;
  label: string;
  title: string;
  description: string;
}

export type SocialPlatform = 'instagram' | 'facebook' | 'github' | 'linkedin';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export const CONTACT_EMAIL = 'muhammad.nabil290303@gmail.com';

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/_muhammad.nabiel/',
  },
  {
    platform: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1AXueqrDAu/',
  },
  {
    platform: 'github',
    label: 'GitHub',
    href: 'https://github.com/Muhammad-nabil99',
  },
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/muhammad-nabil-a54419373/',
  },
];

export const PORTFOLIO_ASSETS = {
  portrait: '/assets/project/avatar.jpeg',
  dinasLogo: '/assets/dinas.png',
  kuraFlowLogo : '/assets/favicon.png',
  anoadevLogo: '/assets/project/anoadev-logo-nav.webp',
  kuraflow: '/assets/project/kuraflow.png',
  edutechFestival: '/assets/project/edutect-festival-btikp-sultra.png',
  mediaBelajar: '/assets/project/media-belajar-btikp-sultra.png',
} as const;

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface AboutContent {
  headline: string;
  paragraphs: string[];
  highlights: { label: string; value: string }[];
}

export const ABOUT_CONTENT: AboutContent = {
  headline:
    'Building reliable, scalable end-to-end systems across the entire development lifecycle.',
  paragraphs: [
    'I’m Muhammad Nabil, a Software Engineer with over a year of experience developing full-stack web and mobile applications, comfortable taking ownership of end-to-end systems across the full SDLC—from system design and automated CI/CD pipelines to production deployment. Driven by strong programming logic and adaptability, I thrive both independently and in collaborative teams, even under tight deadlines.',
    'With a solid foundation in Object-Oriented Programming (OOP) and multi-language development—including Java, PHP (Laravel), JavaScript/TypeScript, React, and React Native—paired with hands-on experience in relational databases like PostgreSQL and MySQL, I focus on writing clean, maintainable code across diverse operating systems to deliver dependable banking and enterprise solutions.',
  ],
  highlights: [
    { label: 'Role', value: 'Software Engineer' },
    { label: 'Focus', value: 'Full-Stack Web & Mobile' },
    { label: 'Core Strength', value: 'UI Craft & Scalable APIs' },
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'My Experience', href: '#experience' },
  { label: 'My Projects', href: '#projects' },
  { label: 'Narasumber', href: '#narasumber' },
  { label: 'Sertifikat', href: '#certificates' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const HARD_SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    items: [
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'TailwindCSS',
      'React Native',
      'Three Js',
    ],
  },
  {
    category: 'Backend',
    items: ['Java', 'Spring', 'PHP', 'Laravel', 'Node.js', 'Express.js'],
  },
  {
    category: 'Database',
    items: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    category: 'Server & Infrastructure',
    items: ['Docker', 'VPS Deployment', 'Shared Hosting', 'Basic Networking'],
  },
  {
    category: 'Operating Systems',
    items: ['Linux (Ubuntu)', 'iOS', 'Windows'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub'],
  },
];

export const SOFT_SKILLS: string[] = [
  'Communication',
  'Teamwork',
  'Adaptability',
  'English (Active / Conversational)',
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-kuraflow',
    heading: 'Kuraflow-in 2026',
    role: 'Fullstack Developer',
    timeline: '21–30 December 2026',
    team: 1,
    contract: 'Part-time',
    logo: PORTFOLIO_ASSETS.kuraFlowLogo,
    summary:
      'Merancang dan membangun aplikasi web dan mobile Kuraflow-in secara end-to-end dengan arsitektur full-stack modern menggunakan metode Agile.',
    highlights: [
      'Membangun antarmuka web dengan React.js dan aplikasi mobile dengan React Native.',
      'Mengembangkan REST API Node.js & Express.js, MySQL, serta optimasi Nginx & Redis.',
    ],
    techStack: [
      'React.js',
      'React Native',
      'Node.js',
      'Express.js',
      'MySQL',
      'Nginx',
      'Redis',
    ],
    projectId: 'kuraflow-web',
    projectPlatform: 'website',
  },
  {
    id: 'exp-edutech-festival',
    heading: 'Edutech Festival BTIKP Sulawesi Tenggara',
    role: 'Fullstack Developer',
    timeline: '04–28 November 2026',
    team: 1,
    contract: 'Part-time',
    logo: '/assets/project/edutech-fesival-btikp-sultra/logo.png',
    summary:
      'Mengembangkan platform resmi Edutech Festival BTIKP Sulawesi Tenggara 2026 secara mandiri untuk pendaftaran 17 Kabupaten/Kota serta portal panitia & juri.',
    highlights: [
      'Membangun frontend interaktif dengan React.js & TypeScript serta backend Laravel melalui metode Hybrid SDLC.',
      'Menyiapkan deployment Docker, Nginx, Redis, dan database MySQL untuk stabilitas selama acara.',
    ],
    techStack: [
      'TypeScript',
      'React.js',
      'Laravel',
      'PHP',
      'MySQL',
      'Nginx',
      'Redis',
      'Docker',
    ],
    projectId: 'edutech-festival',
    projectPlatform: 'website',
  },
  {
    id: 'exp-media-belajar',
    heading: 'Media Belajar Digital Provinsi Sulawesi Tenggara',
    role: 'Fullstack Developer',
    timeline: '14 Oktober – Now 2026',
    team: 1,
    contract: 'Part-time',
    logo: PORTFOLIO_ASSETS.dinasLogo,
    isCurrent: true,
    summary:
      'Membangun dan memelihara portal media pembelajaran digital Provinsi Sulawesi Tenggara menggunakan metode Agile.',
    highlights: [
      'Mengembangkan layanan backend PHP & MySQL untuk pengelolaan materi belajar daring.',
      'Mengoptimalkan infrastruktur dengan Nginx, Redis, Docker, dan Cloudflare untuk akses cepat dan aman.',
    ],
    techStack: ['PHP', 'MySQL', 'Nginx', 'Redis', 'Docker', 'Cloudflare'],
    projectId: 'media-belajar',
    projectPlatform: 'website',
  },
  {
    id: 'exp-spmb',
    heading:
      'SPMB SULTRA 2026 — Dinas Pendidikan dan Kebudayaan Provinsi Sulawesi Tenggara',
    role: 'Head of Team & Frontend Developer',
    company: 'CV. Berdaya Mediatama',
    timeline: '22 Juni – 01 Juli 2026',
    team: 3,
    contract: 'Part-time',
    logo: PORTFOLIO_ASSETS.dinasLogo,
    summary:
      'Memimpin tim beranggotakan 3 orang bersama CV. Berdaya Mediatama dalam membangun SPMB SULTRA 2026 yang melayani ~60.000 pengguna dari 398 sekolah (274 SMA & 124 SMK) tanpa server down.',
    highlights: [
      'Mengembangkan portal pendaftaran & dashboard siswa (SMA/SMK), dashboard operator sekolah, dan dashboard superadmin.',
      'Mengoptimalkan arsitektur Waterfall dengan React.js, TypeScript, Laravel, MySQL, Nginx, Redis, Docker, dan Cloudflare.',
    ],
    techStack: [
      'PHP',
      'Laravel',
      'TypeScript',
      'React.js',
      'MySQL',
      'Nginx',
      'Redis',
      'Docker',
      'Cloudflare',
    ],
    projectId: 'spmb-sultra',
    projectPlatform: 'website',
  },
  {
    id: 'exp-sikap',
    heading: 'SIKAP (Sistem Kenaikan Pangkat Pegawai)',
    role: 'Head of Team & Frontend Developer',
    company: 'CV. ANOA NUSANTARA SOLUSI',
    timeline: '20 November 2025 – 19 Desember 2025',
    team: 3,
    contract: 'Part-time',
    logo: PORTFOLIO_ASSETS.anoadevLogo,
    summary:
      'Memimpin pengembangan bersama CV. ANOA NUSANTARA SOLUSI dan membangun Sistem Kenaikan Pangkat Pegawai (SIKAP) beserta dashboard admin Dinas Pendidikan dan Kebudayaan Provinsi Sulawesi Tenggara.',
    highlights: [
      'Membangun portal SIKAP untuk pegawai (Desktop & Mobile) serta dashboard verifikasi untuk admin.',
      'Mengintegrasikan frontend React.js & TypeScript dengan backend Laravel, MySQL, Nginx, Redis, Docker, dan Cloudflare.',
    ],
    techStack: [
      'PHP',
      'Laravel',
      'TypeScript',
      'React.js',
      'MySQL',
      'Nginx',
      'Redis',
      'Docker',
      'Cloudflare',
    ],
    projectId: 'sikap-pegawai',
    projectPlatform: 'website',
  },
  {
    id: 'exp-web-dikbud-anoa',
    heading:
      'Website dan Dashboard Dinas Pendidikan dan Kebudayaan Provinsi Sulawesi Tenggara',
    role: 'Head of Team & Frontend Developer',
    company: 'CV. ANOA NUSANTARA SOLUSI',
    timeline: '20 November 2025 – 19 Desember 2025',
    team: 3,
    contract: 'Part-time',
    logo: PORTFOLIO_ASSETS.anoadevLogo,
    summary:
      'Mengelola proyek dan membangun website profil resmi serta dashboard manajemen konten Dinas Pendidikan dan Kebudayaan Provinsi Sulawesi Tenggara bersama CV. ANOA NUSANTARA SOLUSI.',
    highlights: [
      'Memimpin tim 3 orang untuk pengembangan portal profil publik dan dashboard admin.',
      'Memastikan integrasi fitur berjalan sesuai jadwal dengan metode Waterfall.',
    ],
    techStack: ['TypeScript', 'React.js', 'Laravel', 'PHP', 'MySQL'],
    projectId: 'website-profil-dikbud',
    projectPlatform: 'website',
  },
  {
    id: 'exp-redesign-dikbud',
    heading:
      'Re-Design Website Official Dinas Pendidikan dan Kebudayaan Provinsi',
    role: 'Head of Team & UI/UX Re-Designer',
    timeline: '10 December 2024 – 10 Januari 2025',
    team: 4,
    contract: 'Part-time',
    logo: PORTFOLIO_ASSETS.dinasLogo,
    summary:
      'Melakukan perancangan ulang tampilan dan pengalaman pengguna website resmi Dinas Pendidikan dan Kebudayaan Provinsi bersama tim berisi 4 orang.',
    highlights: [
      'Memperbarui hierarki informasi, tata letak responsif, dan konsistensi visual portal resmi.',
      'Berkolaborasi dengan tim untuk memastikan implementasi desain yang bersih dan cepat.',
    ],
    techStack: ['Figma'],
    projectId: 'website-profil-dikbud',
    projectPlatform: 'website',
  },
];

export const CERTIFICATE_GROUPS: CertificateGroup[] = [
  {
    id: 'msib',
    heading: 'MSIB & Studi Independen Bersertifikat',
    description:
      'Sertifikat kelulusan dan kepesertaan program Magang & Studi Independen Bersertifikat (Kampus Merdeka) Angkatan 6.',
  },
  {
    id: 'frontend',
    heading: 'Front-End & React Web Development',
    description:
      'Sertifikasi pengembangan antarmuka web modern dari dasar HTML/CSS hingga React dan Front-End Web Developer Expert.',
  },
  {
    id: 'javascript-backend',
    heading: 'JavaScript & Back-End Development',
    description:
      'Sertifikasi penguasaan JavaScript modern dan pengembangan RESTful API sisi server.',
  },
  {
    id: 'foundations',
    heading: 'Software Engineering, Git & Dasar Pemrograman',
    description:
      'Sertifikasi fondasi rekayasa perangkat lunak, logika pemrograman, version control Git/GitHub, dan kesiapan karier developer.',
  },
  {
    id: 'language',
    heading: 'Bahasa Inggris',
    description:
      'Sertifikat kemampuan komunikasi bahasa Inggris.',
  },
];

function certificateFileUrl(fileName: string): string {
  return `/assets/sertificate/${encodeURIComponent(fileName)}`;
}

const COMPANY_WORK_LETTERS: Record<string, string> = {
  'CV. ANOA NUSANTARA SOLUSI': 'anoa_nusantara_solusi.pdf',
};

export interface WorkLetterFile {
  fileName: string;
  fileUrl: string;
}

export function getWorkLetter(company?: string): WorkLetterFile | null {
  if (!company) return null;
  const fileName = COMPANY_WORK_LETTERS[company];
  if (!fileName) return null;
  return {
    fileName,
    fileUrl: `/assets/surat_pengalaman_kerja/${encodeURIComponent(fileName)}`,
  };
}

export const CERTIFICATE_ITEMS: CertificateItem[] = [
  // MSIB & Studi Independen Bersertifikat
  {
    id: 'cert-sib-dicoding-6',
    title:
      'Sertifikat Kelulusan MSIB Angkatan 6 — Front-End Web & Back-End Developer',
    issuer: 'Dicoding Indonesia × Kampus Merdeka (PT Presentologics)',
    year: '30 Juni 2024',
    category: 'MSIB Batch 6',
    group: 'msib',
    credentialId: 'DCD/SIB6/GRAD/XXIV-6/F7186YA191',
    fileName: '[SIB Dicoding Cycle 6] Sertifikat - F7186YA191.pdf',
    fileUrl: certificateFileUrl(
      '[SIB Dicoding Cycle 6] Sertifikat - F7186YA191.pdf'
    ),
    summary:
      'Menyelesaikan pelatihan Front-End Web dan Back-End Program SIB Dicoding × Kampus Merdeka Angkatan 6 yang diselenggarakan pada 16 Februari – 30 Juni 2024.',
  },
  {
    id: 'cert-msib-kampus-merdeka-6',
    title: 'Sertifikat Kepesertaan Studi Independen Bersertifikat Angkatan 6',
    issuer: 'Pelaksana Pusat Kampus Merdeka · Kemendikbudristek',
    year: 'Juni 2024',
    category: 'Kampus Merdeka',
    group: 'msib',
    credentialId: 'ID Kegiatan: 8126526',
    fileName: 'sertifikat lulus MSIB batch 6.pdf',
    fileUrl: certificateFileUrl('sertifikat lulus MSIB batch 6.pdf'),
    summary:
      'Sertifikat kepesertaan resmi Kampus Merdeka atas penyelesaian seluruh kewajiban dalam program Studi Independen Bersertifikat Angkatan 6 di Dicoding Indonesia.',
  },

  // Front-End & React Web Development
  {
    id: 'cert-dicoding-react-fundamental',
    title: 'Belajar Fundamental Aplikasi Web dengan React',
    issuer: 'Dicoding Indonesia',
    year: '25 Juli 2024',
    category: 'React · Intermediate',
    group: 'frontend',
    credentialId: '1RXYL3JL1PVM',
    credentialUrl: 'https://www.dicoding.com/certificates/1RXYL3JL1PVM',
    fileName: 'Belajar Fundamental Aplikasi Web dengan React.pdf',
    fileUrl: certificateFileUrl(
      'Belajar Fundamental Aplikasi Web dengan React.pdf'
    ),
    summary:
      'Membangun aplikasi web React tingkat menengah dengan validasi properti, routing, lifecycle, React Hooks, Context, serta integrasi RESTful API.',
  },
  {
    id: 'cert-dicoding-react-web',
    title: 'Belajar Membuat Aplikasi Web dengan React',
    issuer: 'Dicoding Indonesia',
    year: '10 Juli 2024',
    category: 'React · Beginner',
    group: 'frontend',
    credentialId: 'EYX4V8OL6ZDL',
    credentialUrl: 'https://www.dicoding.com/certificates/EYX4V8OL6ZDL',
    fileName: 'Belajar Membuat Aplikasi Web dengan React.pdf',
    fileUrl: certificateFileUrl(
      'Belajar Membuat Aplikasi Web dengan React.pdf'
    ),
    summary:
      'Pengembangan antarmuka aplikasi web interaktif menggunakan arsitektur komponen React, JSX, properti, dan stateful component.',
  },
  {
    id: 'cert-dicoding-frontend-expert',
    title: 'Menjadi Front-End Web Developer Expert',
    issuer: 'Dicoding Indonesia',
    year: '25 Mei 2024',
    category: 'Front-End · Expert',
    group: 'frontend',
    credentialId: 'N9ZOMM680PG5',
    credentialUrl: 'https://www.dicoding.com/certificates/N9ZOMM680PG5',
    fileName: 'Menjadi FrontEnd Web Developer Expert.pdf',
    fileUrl: certificateFileUrl('Menjadi FrontEnd Web Developer Expert.pdf'),
    summary:
      'Standar industri Front-End Web Expert mencakup pendekatan mobile-first, aksesibilitas, Progressive Web Apps (PWA), automated testing, dan optimasi performa web.',
  },
  {
    id: 'cert-dicoding-frontend-fundamental',
    title: 'Belajar Fundamental Front-End Web Development',
    issuer: 'Dicoding Indonesia',
    year: '06 April 2024',
    category: 'Front-End · Intermediate',
    group: 'frontend',
    credentialId: 'QLZ97D5MDP5D',
    credentialUrl: 'https://www.dicoding.com/certificates/QLZ97D5MDP5D',
    fileName: 'belajar fundamental front end web.pdf',
    fileUrl: certificateFileUrl('belajar fundamental front end web.pdf'),
    summary:
      'Penerapan sintaks ES6, Web Components, pengelolaan paket dengan npm, module bundling menggunakan Webpack, dan integrasi data asinkron via REST API.',
  },
  {
    id: 'cert-dicoding-frontend-pemula',
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    issuer: 'Dicoding Indonesia',
    year: '19 Maret 2024',
    category: 'Front-End · Beginner',
    group: 'frontend',
    credentialId: '2VX3OG6D3ZYQ',
    credentialUrl: 'https://www.dicoding.com/certificates/2VX3OG6D3ZYQ',
    fileName: 'belajar membuat Front End untuk pemula.pdf',
    fileUrl: certificateFileUrl(
      'belajar membuat Front End untuk pemula.pdf'
    ),
    summary:
      'Pengelolaan Browser Object Model (BOM), manipulasi Document Object Model (DOM), event handling, dan penyimpanan data lokal menggunakan Web Storage.',
  },
  {
    id: 'cert-dicoding-dasar-web',
    title: 'Belajar Dasar Pemrograman Web',
    issuer: 'Dicoding Indonesia',
    year: '01 Maret 2024',
    category: 'Web · Fundamental',
    group: 'frontend',
    credentialId: 'QLZ94Y862P5D',
    credentialUrl: 'https://www.dicoding.com/certificates/QLZ94Y862P5D',
    fileName: 'belajar dasar pemprograman.pdf',
    fileUrl: certificateFileUrl('belajar dasar pemprograman.pdf'),
    summary:
      'Pembangunan halaman web semantik dengan HTML5 dan perancangan tata letak responsif modern menggunakan CSS dan Flexbox.',
  },

  // JavaScript & Back-End Development
  {
    id: 'cert-dicoding-backend-pemula',
    title: 'Belajar Membuat Aplikasi Back-End untuk Pemula',
    issuer: 'Dicoding Indonesia',
    year: '30 Mei 2024',
    category: 'Back-End · Node.js',
    group: 'javascript-backend',
    credentialId: '2VX3RRDVJZYQ',
    credentialUrl: 'https://www.dicoding.com/certificates/2VX3RRDVJZYQ',
    fileName: 'Belajar Membuat Aplikasi Back-End untuk Pemula.pdf',
    fileUrl: certificateFileUrl(
      'Belajar Membuat Aplikasi Back-End untuk Pemula.pdf'
    ),
    summary:
      'Pengembangan layanan RESTful API menggunakan Node.js, perancangan endpoint web service, serta pengujian otomatis menggunakan Postman.',
  },
  {
    id: 'cert-udemy-js-complete',
    title: 'The Complete JavaScript Course 2024: From Zero to Expert!',
    issuer: 'Udemy · Jonas Schmedtmann',
    year: '03 April 2024',
    category: 'JavaScript · 68.5 Hours',
    group: 'javascript-backend',
    credentialId: 'UC-05aaa9dd-4dcb-4c5e-935a-6c0f0f824789',
    credentialUrl:
      'https://ude.my/UC-05aaa9dd-4dcb-4c5e-935a-6c0f0f824789',
    fileName: 'udemy javascript ultimate course.pdf',
    fileUrl: certificateFileUrl('udemy javascript ultimate course.pdf'),
    summary:
      'Pelatihan JavaScript komprehensif berdurasi 68,5 jam yang mencakup fundamental hingga mahir: ES6+, OOP, asynchronous JavaScript, dan arsitektur aplikasi web modern.',
  },
  {
    id: 'cert-dicoding-dasar-js',
    title: 'Belajar Dasar Pemrograman JavaScript',
    issuer: 'Dicoding Indonesia',
    year: '07 Maret 2024',
    category: 'JavaScript · Fundamental',
    group: 'javascript-backend',
    credentialId: 'KEXL86WLYZG2',
    credentialUrl: 'https://www.dicoding.com/certificates/KEXL86WLYZG2',
    fileName: 'belajar dasar pemprograman javascript.pdf',
    fileUrl: certificateFileUrl('belajar dasar pemprograman javascript.pdf'),
    summary:
      'Penguasaan dasar bahasa pemrograman JavaScript meliputi struktur data, functional programming, OOP, module, error handling, dan proses asinkron.',
  },

  // Software Engineering, Git & Dasar Pemrograman
  {
    id: 'cert-dicoding-meniti-karier',
    title: 'Meniti Karier sebagai Software Developer',
    issuer: 'Dicoding Indonesia',
    year: '10 Mei 2024',
    category: 'Software Career',
    group: 'foundations',
    credentialId: 'JLX17DJ4GX72',
    credentialUrl: 'https://www.dicoding.com/certificates/JLX17DJ4GX72',
    fileName: 'Meniti Karier sebagai Software Developer.pdf',
    fileUrl: certificateFileUrl(
      'Meniti Karier sebagai Software Developer.pdf'
    ),
    summary:
      'Pemahaman berbagai peran di industri perangkat lunak, standar kompetensi kerja, serta persiapan membangun karier profesional sebagai Software Developer.',
  },
  {
    id: 'cert-dicoding-git-github',
    title: 'Belajar Dasar Git dengan GitHub',
    issuer: 'Dicoding Indonesia',
    year: '23 Februari 2024',
    category: 'Version Control',
    group: 'foundations',
    credentialId: '2VX3OE2KJZYQ',
    credentialUrl: 'https://www.dicoding.com/certificates/2VX3OE2KJZYQ',
    fileName: 'belajar dasar git dan github.pdf',
    fileUrl: certificateFileUrl('belajar dasar git dan github.pdf'),
    summary:
      'Pengelolaan kode sumber menggunakan Git dan GitHub mencakup branching, merging, resolusi konflik, pull request, dan alur kolaborasi tim.',
  },
  {
    id: 'cert-dicoding-dasar-pengembang-software',
    title: 'Memulai Dasar Pemrograman untuk Menjadi Pengembang Software',
    issuer: 'Dicoding Indonesia',
    year: '18 Februari 2024',
    category: 'Software Engineering',
    group: 'foundations',
    credentialId: '0LZ02N37KX65',
    credentialUrl: 'https://www.dicoding.com/certificates/0LZ02N37KX65',
    fileName:
      'Memulai Dasar Pemrograman untuk Menjadi Pengembang Software.pdf',
    fileUrl: certificateFileUrl(
      'Memulai Dasar Pemrograman untuk Menjadi Pengembang Software.pdf'
    ),
    summary:
      'Fondasi pengembangan perangkat lunak meliputi identifikasi kebutuhan aplikasi, perancangan alur program, penulisan kode dasar, dan dokumentasi.',
  },
  {
    id: 'cert-dicoding-logika-pemrograman',
    title: 'Pengenalan ke Logika Pemrograman (Programming Logic 101)',
    issuer: 'Dicoding Indonesia',
    year: '12 Februari 2024',
    category: 'Programming Logic',
    group: 'foundations',
    credentialId: 'JMZVDON5JZN9',
    credentialUrl: 'https://www.dicoding.com/certificates/JMZVDON5JZN9',
    fileName: 'pengenalan ke logika pemprograman.pdf',
    fileUrl: certificateFileUrl('pengenalan ke logika pemprograman.pdf'),
    summary:
      'Pengenalan logika pemrograman, gerbang logika dasar, dan penerapan pola berpikir komputasional untuk memecahkan masalah secara sistematis.',
  },

  // Bahasa Inggris
  {
    id: 'cert-tnec-basic-speaking',
    title: 'Certificate of Completion — Basic Speaking (Grade A / Excellent)',
    issuer: 'Titik Nol English Course · Kampung Inggris Pare',
    year: '25 Oktober 2023',
    category: 'English Speaking',
    group: 'language',
    credentialId: '3224/SBX/TNEC/X/2023',
    fileName: 'english basic speaking.pdf',
    fileUrl: certificateFileUrl('english basic speaking.pdf'),
    summary:
      'Menyelesaikan program Basic Speaking dengan predikat A (Excellent) pada periode 25 September – 25 Oktober 2023 di Titik Nol English Course.',
  },
];

function narasumberImageUrl(...segments: string[]): string {
  return `/assets/narasumber/${segments.map((s) => encodeURIComponent(s)).join('/')}`;
}

export const SPEAKER_SESSIONS: SpeakerSession[] = [
  {
    id: 'narasumber-bombana',
    title: 'Workshop Pengembangan Talenta Digital AI dan Coding',
    location: 'Kabupaten Bombana, Sulawesi Tenggara',
    jenjang: 'SMK',
    topic: 'AI & Coding Workshop',
    summary:
      'Memandu sesi workshop praktis penerapan kecerdasan buatan (AI) dan dasar pemrograman untuk mendukung pembelajaran serta produktivitas peserta.',
    description: [
      'Kehormatan bagi saya dipercaya oleh Balai Teknologi Informasi dan Komunikasi (BTIKP) Dinas Pendidikan dan Kebudayaan Sulawesi Tenggara untuk mengisi workshop AI & Coding bagi 17 guru SMK hebat se-Kabupaten Bombana.',
      'Tujuan utama workshop ini jelas: memastikan para guru mampu merancang game dan Media Pembelajaran Interaktif (MPI) secara mandiri lewat alur yang terstruktur — mengenal kelebihan & kekurangan tools AI, menyusun ide kreatif menggunakan metode CARE (Context, Action, Result/Reason, Example) di hari pertama, serta praktik langsung merancang dan publish aplikasi web secara serverless di hari kedua.',
      'Hanya dalam dua hari, para guru sukses merancang aplikasi berbasis web sesuai bidang keahlian masing-masing, mulai dari game simulasi rakit PC, simulasi jaringan komputer, hingga game Battle Royale.',
      'Gerakan transformasi digital ini tentu tidak berhenti di sini. Saya juga didampingi oleh dua narasumber hebat yang merupakan alumni workshop sebelumnya. Mereka kini telah berhasil membangun sistem digital di sekolah masing-masing, mulai dari aplikasi absensi dan kontrol siswa.',
    ],
    hashtags: ['#BTIKPSultra', '#Edutech', '#GuruSMK', '#Bombana', '#AICoding'],
    galleries: [
      {
        label: 'Hari 1',
        images: [
          narasumberImageUrl('bombana', 'hari-1', 'first-image-thumbnail.jpeg'),
          narasumberImageUrl(
            'bombana',
            'hari-1',
            'WhatsApp Image 2026-12-23 at 14.51.05 (1).jpeg'
          ),
          narasumberImageUrl(
            'bombana',
            'hari-1',
            'WhatsApp Image 2026-12-23 at 14.51.05 (2).jpeg'
          ),
          narasumberImageUrl(
            'bombana',
            'hari-1',
            'WhatsApp Image 2026-12-23 at 14.51.07 (2).jpeg'
          ),
          narasumberImageUrl('bombana', 'hari-1', 'last-image.jpeg'),
        ],
      },
      {
        label: 'Hari 2',
        images: [
          narasumberImageUrl('bombana', 'hari-2', 'first-image-thumbnail.jpeg'),
          narasumberImageUrl(
            'bombana',
            'hari-2',
            'WhatsApp Image 2026-12-23 at 14.51.02 (1).jpeg'
          ),
          narasumberImageUrl(
            'bombana',
            'hari-2',
            'WhatsApp Image 2026-12-23 at 14.51.07 (1).jpeg'
          ),
          narasumberImageUrl('bombana', 'hari-2', 'last-image.jpeg'),
        ],
      },
    ],
  },
  {
    id: 'narasumber-kendari',
    title: 'Pelatihan Pengembangan Coding Berbasis AI',
    location: 'Kota Kendari, Sulawesi Tenggara',
    jenjang: 'SMA & SMK',
    topic: 'Digitalisasi Pembelajaran',
    summary:
      'Berbagi materi dan praktik terbaik mengenai digitalisasi pembelajaran berbasis AI dan coding tingkat Provinsi Sulawesi Tenggara di Kota Kendari.',
    description: [
      'Dari tanggal 18–23 Mei 2026 kemarin, perwakilan guru SMA & SMK terpilih dari seluruh Sulawesi Tenggara berkumpul dalam Pelatihan Pengembangan Coding Berbasis AI.',
      'Bukan cuma teori, lewat Training of Trainer (ToT) ini para guru langsung ditantang merancang gim interaktif edukatif yang seru untuk mata pelajaran masing-masing.',
      'Memanfaatkan ekosistem AI mulai dari Canva AI, ChatGPT, Google Gemini, Google Anti Gravity, Cursor, Lovable, hingga Supabase, pelatihan intensif selama 3 hari per jenjang ini sukses menghasilkan karya-karya keren. Di hari penutup, para peserta langsung mempraktikkan gim buatan mereka di papan interaktif digital!',
      'Inilah bukti nyata komitmen para pendidik di Sultra untuk terus meningkatkan kompetensi dan membawa transformasi digital ke dalam ruang kelas. Kreatif, adaptif, dan siap menyongsong masa depan!',
    ],
    hashtags: [
      '#ArtificialIntelligence',
      '#CodingUntukGuru',
      '#InovasiPembelajaran',
      '#SulawesiTenggara',
      '#DigitalTransformation',
      '#GuruPembelajar',
    ],
    galleries: [
      {
        label: 'Dokumentasi',
        images: [
          narasumberImageUrl('kendari', 'first-image-thumbnail.jpeg'),
          narasumberImageUrl(
            'kendari',
            'WhatsApp Image 2026-12-23 at 15.12.01.jpeg'
          ),
          narasumberImageUrl(
            'kendari',
            'WhatsApp Image 2026-12-23 at 15.12.01 (2).jpeg'
          ),
          narasumberImageUrl(
            'kendari',
            'WhatsApp Image 2026-12-23 at 15.12.02 (1).jpeg'
          ),
          narasumberImageUrl('kendari', 'last-image.jpeg'),
        ],
      },
    ],
  },
  {
    id: 'narasumber-unaaha',
    title:
      'Peningkatan Kompetensi Guru Digitalisasi Pembelajaran melalui Pemanfaatan AI dan Teknologi Interaktif untuk Mewujudkan Pembelajaran yang Inovatif, Kreatif, dan Bermakna',
    location: 'Unaaha, Kabupaten Konawe, Sulawesi Tenggara',
    jenjang: 'SMK',
    topic: 'Digitalisasi Pembelajaran',
    hideSocialLinks: true,
    summary:
      'Membawakan sesi pengenalan dan implementasi digitalisasi pembelajaran AI dan coding untuk mendukung kompetensi teknologi di SMK 01 Unaaha.',
    galleries: [
      {
        label: 'Dokumentasi',
        images: [
          narasumberImageUrl('unaaha', 'first-image-thumbnail.jpeg'),
          narasumberImageUrl(
            'unaaha',
            'WhatsApp Image 2026-12-23 at 15.02.47 (1).jpeg'
          ),
          narasumberImageUrl(
            'unaaha',
            'WhatsApp Image 2026-12-23 at 15.02.47 (2).jpeg'
          ),
          narasumberImageUrl(
            'unaaha',
            'WhatsApp Image 2026-12-23 at 15.03.43.jpeg'
          ),
        ],
      },
    ],
  },
];

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    id: 'kuraflow-web',
    title: 'Kuraflow-in',
    logo: PORTFOLIO_ASSETS.kuraFlowLogo,
    platform: 'website',
    category: 'Website · Full-Stack App',
    year: '21–30 December 2026',
    sdlc: 'Agile',
    summary:
      'Aplikasi web Kuraflow-in yang dirancang untuk mengelola alur kerja dan data operasional secara terstruktur dan efisien, terintegrasi dengan versi mobile.',
    highlights: [
      'Frontend responsif menggunakan React.js yang terhubung ke REST API Node.js & Express.js.',
      'Penyimpanan data relasional menggunakan MySQL dengan metode Agile SDLC.',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Nginx', 'Redis'],
    previewImage: '/assets/project/kuraflow-in/production-website.png',
    slides: [
      {
        stage: 'Planning',
        title: 'Planning & Perancangan Alur',
        description:
          'Penyusunan kebutuhan fitur, backlog sprint, serta alur pengelolaan arus kas dan operasional Kuraflow-in menggunakan pendekatan Agile.',
        image: '/assets/project/kuraflow-in/planning.jpeg',
      },
      {
        stage: 'Development',
        title: 'Development (Implementasi Kode)',
        description:
          'Pengembangan aplikasi full-stack menggunakan React.js, REST API Node.js & Express.js, dan database relasional MySQL secara iteratif.',
        image: '/assets/project/kuraflow-in/development.jpeg',
      },
      {
        stage: 'Production · Website',
        title: 'Production Website Kuraflow-in',
        description:
          'Tampilan produksi aplikasi web Kuraflow-in dengan dashboard real-time untuk memantau pemasukan, pengeluaran, dan alur kerja secara efisien.',
        image: '/assets/project/kuraflow-in/production-website.png',
      },
      {
        stage: 'Production · Mobile',
        title: 'Production Mobile Kuraflow-in',
        description:
          'Tampilan produksi aplikasi mobile Kuraflow-in yang tersinkronisasi langsung dengan backend Node.js, Express.js, dan MySQL untuk akses cepat di perangkat bergerak.',
        image: '/assets/project/kuraflow-in/production-mobile.png',
      },
    ],
  },
  {
    id: 'edutech-festival',
    title: 'Edutech Festival BTIKP Sulawesi Tenggara',
    logo: '/assets/project/edutech-fesival-btikp-sultra/logo.png',
    platform: 'website',
    category: 'Website · Event Platform',
    year: '04–28 November 2026',
    sdlc: 'Hybrid',
    summary:
      'Platform website resmi untuk Edutech Festival BTIKP Sulawesi Tenggara 2026, mendukung informasi acara, pendaftaran 17 Kabupaten/Kota, portal panitia & juri, hingga pelaksanaan lomba Gim Edukasi dan Media Pembelajaran Interaktif.',
    highlights: [
      'Dibangun dengan arsitektur full-stack menggunakan React.js, TypeScript, dan Laravel melalui metode Hybrid SDLC.',
      'Dideploy menggunakan Docker dan MySQL untuk stabilitas dan skalabilitas selama masa pendaftaran hingga penjurian.',
    ],
    techStack: [
      'TypeScript',
      'React.js',
      'Laravel',
      'PHP',
      'MySQL',
      'Nginx',
      'Redis',
      'Docker',
    ],
    previewImage:
      '/assets/project/edutech-fesival-btikp-sultra/launcing-and-thumbnail.png',
    liveUrl: 'https://edutech-festival-btikp.online/',
    slides: [
      {
        stage: 'Planning',
        title: 'Perencanaan & Analisis Kebutuhan',
        description:
          'Diskusi perancangan bersama tim BTIKP Sulawesi Tenggara untuk menentukan alur pendaftaran, kategori lomba (Gim Edukasi & Media Interaktif), serta kriteria penilaian juri.',
        image: '/assets/project/edutech-fesival-btikp-sultra/planning.jpeg',
      },
      {
        stage: 'Development',
        title: 'Pengembangan Full-Stack & Infrastruktur',
        description:
          'Implementasi antarmuka React.js + TypeScript, backend Laravel & PHP, database MySQL, serta penyiapan environment container Docker secara iteratif menggunakan Hybrid SDLC.',
        image: '/assets/project/edutech-fesival-btikp-sultra/development.jpeg',
      },
      {
        stage: 'Launching',
        title: 'Peluncuran Portal Resmi Edutech Festival 2026',
        description:
          'Tampilan portal resmi edutech-festival-btikp.online yang melayani pendaftaran dari 17 Kabupaten/Kota Sulawesi Tenggara serta akses Portal Panitia & Juri.',
        image:
          '/assets/project/edutech-fesival-btikp-sultra/launcing-and-thumbnail.png',
      },
      {
        stage: 'Launching · Live Usage',
        title: 'Penggunaan Langsung oleh Panitia & Juri',
        description:
          'Portal diakses langsung secara real-time melalui perangkat tablet saat proses verifikasi dan penjurian karya peserta di lokasi kegiatan.',
        image: '/assets/project/edutech-fesival-btikp-sultra/launcing-2.JPG',
      },
      {
        stage: 'Launching · Event',
        title: 'Pelaksanaan & Penganugerahan Pemenang',
        description:
          'Dokumentasi pelaksanaan EduTech Creative Festival BTIKP 2026 bersama peserta dan pemenang kategori Gim Edukasi dan Media Pembelajaran Interaktif.',
        image: '/assets/project/edutech-fesival-btikp-sultra/launcing-3.JPG',
      },
    ],
  },
  {
    id: 'media-belajar',
    title: 'Media Belajar Digital Provinsi Sulawesi Tenggara',
    logo: PORTFOLIO_ASSETS.dinasLogo,
    platform: 'website',
    category: 'Website · EdTech Portal',
    year: '14 Oktober – Now 2026',
    sdlc: 'Agile',
    summary:
      'Portal media pembelajaran digital untuk Provinsi Sulawesi Tenggara yang memudahkan akses materi dan sumber belajar secara daring.',
    highlights: [
      'Backend PHP dan MySQL yang ringan dan andal untuk akses siswa dan guru.',
      'Dioptimalkan dengan Docker dan Cloudflare untuk keamanan serta kecepatan distribusi konten.',
    ],
    techStack: ['PHP', 'MySQL', 'Nginx', 'Redis', 'Docker', 'Cloudflare'],
    previewImage:
      '/assets/project/media-belajar-sultra/production-thumbnail.png',
    liveUrl: 'https://media-belajar.btikpsultra.online/',
    slides: [
      {
        stage: 'Development',
        title: 'Development (Implementasi Kode)',
        description:
          'Pengembangan portal Media Belajar Digital menggunakan PHP dan MySQL yang dikemas dengan Docker serta Cloudflare melalui pendekatan Agile SDLC.',
        image: '/assets/project/media-belajar-sultra/development.jpeg',
      },
      {
        stage: 'Production',
        title: 'Production — Portal Media Belajar Digital',
        description:
          'Tampilan produksi portal media-belajar.btikpsultra.online yang memudahkan guru dan siswa Provinsi Sulawesi Tenggara mengakses bahan ajar daring.',
        image: '/assets/project/media-belajar-sultra/production-thumbnail.png',
      },
      {
        stage: 'Launching',
        title: 'Launching Media Belajar Digital Sultra',
        description:
          'Dokumentasi peluncuran resmi Media Belajar Digital Dinas Pendidikan dan Kebudayaan Provinsi Sulawesi Tenggara.',
        image: '/assets/project/media-belajar-sultra/launcing.JPG',
      },
    ],
  },
  {
    id: 'spmb-sultra',
    title: 'SPMB SULTRA 2026',
    logo: PORTFOLIO_ASSETS.dinasLogo,
    platform: 'website',
    category: 'Website · Multi-Role System',
    year: '22 Juni – 01 Juli 2026',
    sdlc: 'Waterfall',
    company: 'CV. Berdaya Mediatama',
    previewImage: '/assets/project/spmb/production-1.png',
    tagline: 'Dari satu dokumen, menjadi sistem yang digunakan dalam skala besar.',
    summary:
      'SPMB SULTRA 2026 merupakan salah satu project terbesar yang kami kerjakan bersama tim beranggotakan 3 orang. Berawal dari satu dokumen dan hasil diskusi bersama Dinas Pendidikan Provinsi Sulawesi Tenggara, kami membangun sistem yang modern, mudah digunakan, dan dapat diakses melalui komputer, tablet, maupun smartphone.',
    details: [
      'Sistem ini dipersiapkan untuk melayani sekitar 60.000 pengguna dari 398 sekolah, terdiri dari 274 SMA dan 124 SMK. Jumlah tersebut menjadi tantangan terbesar yang pernah kami tangani.',
    ],
    highlightsHeading: 'Hasil yang Kami Capai',
    highlights: [
      'Sistem tetap berjalan lancar selama kegiatan tanpa mengalami server down.',
      'Menghemat biaya server hingga puluhan juta rupiah dengan penggunaan sumber daya yang lebih efisien.',
      'Dapat digunakan di berbagai perangkat, mulai dari komputer hingga smartphone.',
      'Mempermudah pekerjaan operator melalui fitur yang membantu pengelolaan data siswa.',
      'Tampilan lebih modern dan sederhana, sehingga mudah dipahami dan dioperasikan.',
      'Mendukung proses yang lebih transparan dan dapat dipertanggungjawabkan.',
    ],
    closingNote:
      'Bagi kami, keberhasilan project ini bukan hanya tentang sistem yang selesai dibangun, tetapi tentang sistem yang dapat berjalan lancar, membantu pekerjaan menjadi lebih mudah, dan memberikan manfaat bagi puluhan ribu pengguna.',
    techStack: [
      'PHP',
      'Laravel',
      'TypeScript',
      'React.js',
      'MySQL',
      'Nginx',
      'Redis',
      'Docker',
      'Cloudflare',
    ],
    slides: [
      {
        stage: 'Planning',
        title: 'Planning & Analisis Kebutuhan',
        description:
          'Penyusunan ruang lingkup sistem SPMB 2026 bersama pemangku kepentingan untuk memetakan alur pendaftaran jenjang SMA, SMK, dan SLB se-Sulawesi Tenggara.',
        image: '/assets/project/spmb/planning-hari-pertama.jpeg',
      },
      {
        stage: 'System Design',
        title: 'System Design (UML)',
        description:
          'Perancangan sistem menggunakan UML meliputi Use Case Diagram, Sequence Diagram, Class Diagram, dan Activity Diagram untuk memetakan alur serta hak akses multi-role (Siswa, Operator Sekolah, Superadmin).',
        image: '/assets/project/spmb/system-design.jpeg',
      },
      {
        stage: 'Development',
        title: 'Development (Implementasi Kode)',
        description:
          'Pengembangan kode frontend (React.js & TypeScript) dan backend (Laravel & MySQL) beserta container Docker dan Cloudflare.',
        image: '/assets/project/spmb/development.jpeg',
      },
      {
        stage: 'Testing',
        title: 'Testing',
        description:
          'Pengujian fungsional dan validasi alur pendaftaran, unggah berkas, serta verifikasi operator sekolah sebelum tahap evaluasi dan produksi.',
        image: '/assets/project/spmb/testing.jpeg',
      },
      {
        stage: 'Evaluation · Hari 1',
        title: 'Evaluasi Pelaksanaan Hari Pertama',
        description:
          'Evaluasi pelaksanaan hari pertama untuk meninjau hasil pengujian, kelengkapan fitur, dan masukan operasional sebelum masuk tahap produksi.',
        image: '/assets/project/spmb/evaluation-hari-pertama.jpeg',
      },
      {
        stage: 'Evaluation · Hari 2',
        title: 'Evaluasi Pelaksanaan Hari Kedua',
        description:
          'Evaluasi pelaksanaan hari kedua untuk memverifikasi seluruh penyempurnaan sehingga sistem siap dirilis ke tahap produksi.',
        image: '/assets/project/spmb/evaluation-hari-kedua.jpeg',
      },
      {
        stage: 'Production',
        title: 'Production — Portal Resmi SPMB 2026',
        description:
          'Peluncuran portal utama SPMB 2026 Dinas Pendidikan dan Kebudayaan Provinsi Sulawesi Tenggara lengkap dengan panduan, pengaduan, dan akses pendaftaran.',
        image: '/assets/project/spmb/production-1.png',
      },
      {
        stage: 'Production',
        title: 'Production — Landing Page, Dashboard SMA, SMK & Operator',
        description:
          'Tampilan produksi responsif lintas perangkat (Mobile, Tablet, Desktop) untuk Landing Page, Dashboard Siswa SMA, Dashboard Siswa SMK, dan Dashboard Operator Sekolah.',
        image: '/assets/project/spmb/production-2.png',
      },
      {
        stage: 'Bimtek',
        title: 'Bimtek Penggunaan Aplikasi',
        description:
          'Pendampingan dan bimbingan teknis operasional aplikasi SPMB bagi operator sekolah dan tim pengelola sebelum pendaftaran dibuka secara luas.',
        image: '/assets/project/spmb/bimtek-penggunaan-app.jpeg',
      },
      {
        stage: 'Maintenance',
        title: 'Maintenance',
        description:
          'Pemeliharaan rutin, monitoring performa server, dan penanganan kendala teknis secara cepat selama periode pendaftaran berlangsung.',
        image: '/assets/project/spmb/maintenance.jpeg',
      },
      {
        stage: 'Pelaksanaan MPLS',
        title: 'Pelaksanaan MPLS di 398 Sekolah se-Sulawesi Tenggara',
        description:
          'Dokumentasi pelaksanaan MPLS pasca-SPMB di berbagai sekolah (terdiri dari 274 SMA dan 124 SMK dengan sekitar 60.000 pengguna). Menampilkan 4 dokumentasi sekolah serta +394 sekolah lainnya di seluruh Sulawesi Tenggara.',
        collageImages: [
          '/assets/project/spmb/mpls-1.jpeg',
          '/assets/project/spmb/mpls-2.jpeg',
          '/assets/project/spmb/mpls-3.jpeg',
          '/assets/project/spmb/mpls-4.jpeg',
        ],
        collageMoreCount: 394,
        collageMoreLabel: 'sekolah lainnya (274 SMA & 124 SMK)',
      },
    ],
  },
  {
    id: 'sikap-pegawai',
    title: 'SIKAP (Sistem Kenaikan Pangkat Pegawai)',
    logo: PORTFOLIO_ASSETS.dinasLogo,
    platform: 'website',
    category: 'Website · Enterprise HR System',
    year: '20 November 2025 – 19 Desember 2025',
    sdlc: 'Waterfall',
    company: 'CV. ANOA NUSANTARA SOLUSI',
    previewImage:
      '/assets/project/sikap/production-dashboard-desktop-for-pegawai.png',
    summary:
      'Sistem informasi kenaikan pangkat pegawai berbasis web untuk mempermudah pengajuan, verifikasi berkas, dan monitoring status kenaikan pangkat di lingkungan Dinas Pendidikan dan Kebudayaan Provinsi Sulawesi Tenggara.',
    highlights: [
      'SIKAP for pegawai untuk pengajuan, unggah berkas, dan pemantauan status kenaikan pangkat (Desktop & Mobile).',
      'Dashboard SIKAP for admin untuk verifikasi, validasi berjenjang, dan pengelolaan data kepegawaian.',
    ],
    techStack: [
      'PHP',
      'Laravel',
      'TypeScript',
      'React.js',
      'MySQL',
      'Nginx',
      'Redis',
      'Docker',
      'Cloudflare',
    ],
    slides: [
      {
        stage: 'Planning',
        title: 'Planning & Analisis Kebutuhan',
        description:
          'Pemetaan kebutuhan bisnis dan alur administrasi kenaikan pangkat pegawai bersama tim Dinas Pendidikan dan Kebudayaan Provinsi Sulawesi Tenggara.',
        image: '/assets/project/sikap/planning.jpeg',
      },
      {
        stage: 'System Design',
        title: 'System Design (UML)',
        description:
          'Perancangan sistem menggunakan UML (Use Case, Sequence Diagram, Class Diagram, Activity Diagram) serta skema relasi data pegawai dan berkas SK.',
        image: '/assets/project/sikap/design-system.jpeg',
      },
      {
        stage: 'Development',
        title: 'Development (Implementasi Kode)',
        description:
          'Pengembangan antarmuka React.js & TypeScript, REST API Laravel & PHP, database MySQL, serta deployment container Docker dengan proteksi Cloudflare.',
        image: '/assets/project/sikap/developement(code).jpeg',
      },
      {
        stage: 'Testing',
        title: 'Testing',
        description:
          'Pengujian fungsional pada modul pengajuan pegawai, unggah berkas, validasi SK, dan hak akses admin untuk memastikan sistem bebas kendala.',
        image: '/assets/project/sikap/testing.jpeg',
      },
      {
        stage: 'Evaluation',
        title: 'Evaluation',
        description:
          'Evaluasi hasil pengujian dan penyesuaian akhir terhadap alur verifikasi dokumen sebelum sistem dirilis ke lingkungan produksi.',
        image: '/assets/project/sikap/evaluation.jpeg',
      },
      {
        stage: 'Production · Pegawai',
        title: 'Dashboard SIKAP Pegawai (Desktop)',
        description:
          'Portal pegawai versi desktop untuk melihat status pangkat, kelengkapan profil, kelengkapan data SK, unggah berkas, serta manajemen arsip secara terpusat.',
        image:
          '/assets/project/sikap/production-dashboard-desktop-for-pegawai.png',
      },
      {
        stage: 'Production · Mobile',
        title: 'Dashboard SIKAP Pegawai (Mobile)',
        description:
          'Tampilan responsif versi mobile agar pegawai dapat memantau status pengajuan kenaikan pangkat kapan saja langsung dari smartphone.',
        image:
          '/assets/project/sikap/production-dashboard-mobile-for-pegawai.png',
      },
      {
        stage: 'Production · Admin',
        title: 'Dashboard SIKAP untuk Admin',
        description:
          'Panel admin terpusat untuk verifikasi berkas pengajuan pegawai, pengelolaan konten layanan, serta monitoring data kepegawaian.',
        image: '/assets/project/sikap/production-dashboard-for-admin.png',
      },
      {
        stage: 'Bimtek · 1',
        title: 'Bimbingan Teknis Penggunaan Aplikasi (Sesi 1)',
        description:
          'Sosialisasi dan bimbingan teknis pengoperasian SIKAP bagi admin dan perwakilan pegawai.',
        image: '/assets/project/sikap/bimtek-1.jpeg',
      },
      {
        stage: 'Bimtek · 2',
        title: 'Bimbingan Teknis Penggunaan Aplikasi (Sesi 2)',
        description:
          'Pendampingan praktik langsung alur pengajuan, verifikasi dokumen, dan penyelesaian kendala operasional di lapangan.',
        image: '/assets/project/sikap/bimtek-2.jpeg',
      },
    ],
  },
  {
    id: 'website-profil-dikbud',
    title:
      'Website dan Dashboard Dinas Pendidikan dan Kebudayaan Provinsi Sulawesi Tenggara',
    logo: PORTFOLIO_ASSETS.dinasLogo,
    platform: 'website',
    category: 'Website · Official Portal & Dashboard',
    year: '20 November 2025 – 19 Desember 2025',
    sdlc: 'Waterfall',
    company: 'CV. ANOA NUSANTARA SOLUSI',
    previewImage:
      '/assets/project/website-profil-dan-dashboard/production-website-profil.jpeg',
    liveUrl: 'https://dinas.btikpsultra.online/',
    summary:
      'Website profil resmi dan dashboard manajemen konten Dinas Pendidikan dan Kebudayaan Provinsi Sulawesi Tenggara untuk publikasi informasi publik, berita, agenda, layanan, PPID, dan produk hukum.',
    highlights: [
      'Portal profil publik responsif untuk informasi bidang, layanan, berita, pengumuman, dan PPID.',
      'Dashboard admin terpusat untuk pengelolaan konten website secara mudah dan terstruktur.',
    ],
    techStack: ['TypeScript', 'React.js', 'Laravel', 'PHP', 'MySQL'],
    slides: [
      {
        stage: 'Planning',
        title: 'Planning & Analisis Kebutuhan',
        description:
          'Perencanaan struktur informasi, ruang lingkup portal publik, serta kebutuhan manajemen konten bersama Dinas Pendidikan dan Kebudayaan Provinsi Sulawesi Tenggara.',
        image: '/assets/project/website-profil-dan-dashboard/planning.jpeg',
      },
      {
        stage: 'System Design',
        title: 'Design System (UML)',
        description:
          'Perancangan sistem menggunakan UML meliputi Use Case Diagram, Sequence Diagram, Class Diagram, dan Activity Diagram untuk portal profil dan dashboard admin.',
        image: '/assets/project/website-profil-dan-dashboard/design-system.jpeg',
      },
      {
        stage: 'Development',
        title: 'Development (Implementasi Kode)',
        description:
          'Implementasi kode frontend portal profil dan dashboard admin beserta integrasi backend API dan database relasional MySQL.',
        image: '/assets/project/website-profil-dan-dashboard/development.jpeg',
      },
      {
        stage: 'Testing',
        title: 'Testing',
        description:
          'Pengujian fungsional seluruh modul publikasi konten, responsivitas antarmuka, dan validasi hak akses dashboard admin sebelum peluncuran.',
        image: '/assets/project/website-profil-dan-dashboard/testing.jpeg',
      },
      {
        stage: 'Production · Profil',
        title: 'Production — Website Profil Resmi',
        description:
          'Tampilan produksi website profil resmi Dinas Pendidikan dan Kebudayaan Provinsi Sulawesi Tenggara di dinas.btikpsultra.online.',
        image:
          '/assets/project/website-profil-dan-dashboard/production-website-profil.jpeg',
      },
      {
        stage: 'Production · Admin',
        title: 'Production — Dashboard Admin',
        description:
          'Tampilan produksi dashboard admin untuk mengelola logo, hero section, bidang, layanan, berita, agenda, pengumuman, PPID, dan produk hukum.',
        image:
          '/assets/project/website-profil-dan-dashboard/production-website-admin.png',
      },
      {
        stage: 'Launching · 1',
        title: 'Launching Website Profil (Sesi 1)',
        description:
          'Dokumentasi peluncuran resmi Website dan Dashboard Dinas Pendidikan dan Kebudayaan Provinsi Sulawesi Tenggara.',
        image: '/assets/project/website-profil-dan-dashboard/launcing-1.jpeg',
      },
      {
        stage: 'Launching · 2',
        title: 'Launching Website Profil (Sesi 2)',
        description:
          'Dokumentasi sesi lanjutan peluncuran dan serah terima operasional portal bersama jajaran Dinas Pendidikan dan Kebudayaan Provinsi Sulawesi Tenggara.',
        image: '/assets/project/website-profil-dan-dashboard/launcing-2.jpeg',
      },
    ],
  },
  {
    id: 'kuraflow-mobile',
    title: 'Kuraflow-in',
    logo: PORTFOLIO_ASSETS.kuraFlowLogo,
    platform: 'android',
    category: 'Mobile · Android App',
    year: '21–30 December 2026',
    sdlc: 'Agile',
    summary:
      'Versi mobile Kuraflow-in untuk memudahkan akses dan pengelolaan alur kerja langsung dari perangkat Android.',
    highlights: [
      'Dibangun menggunakan React Native dan terintegrasi dengan backend Node.js, Express.js, serta MySQL.',
      'Dirancang untuk pengalaman penggunaan mobile yang cepat dan praktis.',
    ],
    techStack: ['React Native', 'Node.js', 'Express.js', 'MySQL', 'Nginx', 'Redis'],
    previewImage: '/assets/project/kuraflow-in/production-mobile.png',
    slides: [
      {
        stage: 'Planning',
        title: 'Planning & Perancangan Alur',
        description:
          'Penyusunan kebutuhan fitur, backlog sprint, serta alur pengelolaan arus kas dan operasional Kuraflow-in menggunakan pendekatan Agile.',
        image: '/assets/project/kuraflow-in/planning.jpeg',
      },
      {
        stage: 'Development',
        title: 'Development (Implementasi Kode)',
        description:
          'Pengembangan aplikasi mobile React Native yang terhubung ke REST API Node.js & Express.js dan database MySQL.',
        image: '/assets/project/kuraflow-in/development.jpeg',
      },
      {
        stage: 'Production · Mobile',
        title: 'Production Mobile Kuraflow-in',
        description:
          'Tampilan produksi aplikasi mobile Kuraflow-in untuk memantau aktivitas dan laporan harian langsung dari perangkat Android.',
        image: '/assets/project/kuraflow-in/production-mobile.png',
      },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    label: 'Step 01',
    title: '01 Discovery Call',
    description:
      "In the first stage, we'll have a Discovery Call to discuss your goals, needs, and project requirements. This helps us align our vision and set the foundation for a successful collaboration.",
  },
  {
    id: 2,
    label: 'Step 02',
    title: '02 Research & Strategy',
    description:
      'We audit existing flows, map user journeys, and define clear product principles and success metrics before moving into visual exploration.',
  },
  {
    id: 3,
    label: 'Step 03',
    title: '03 Concept & Wireframes',
    description:
      'Rapid structural exploration in low-to-mid fidelity to test information hierarchy, navigation patterns, and core interactions.',
  },
  {
    id: 4,
    label: 'Step 04',
    title: '04 Visual Craft & Systems',
    description:
      'High-fidelity interface design backed by reusable tokens, typography, and motion details that feel cohesive across every touchpoint.',
  },
  {
    id: 5,
    label: 'Step 05',
    title: '05 Handoff & Iteration',
    description:
      'Interactive prototypes, clean specs, and close collaboration with engineering through launch and post-release refinement.',
  },
];
