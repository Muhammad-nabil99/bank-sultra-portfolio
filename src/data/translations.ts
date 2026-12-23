import type { Language } from '../context/LanguageContext';
import type {
  AboutContent,
  CertificateGroup,
  CertificateGroupId,
  CertificateItem,
  ExperienceItem,
  NavItem,
  ProjectItem,
  SpeakerSession,
} from './portfolio';

export const NAV_ITEMS_BY_LANG: Record<Language, NavItem[]> = {
  id: [
    { label: 'Tentang', href: '#about' },
    { label: 'Pengalaman', href: '#experience' },
    { label: 'Proyek', href: '#projects' },
    { label: 'Narasumber', href: '#narasumber' },
    { label: 'Sertifikat', href: '#certificates' },
    { label: 'Keahlian', href: '#skills' },
    { label: 'Kontak', href: '#contact' },
  ],
  en: [
    { label: 'About', href: '#about' },
    { label: 'My Experience', href: '#experience' },
    { label: 'My Projects', href: '#projects' },
    { label: 'Speaker', href: '#narasumber' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ],
};

export const ABOUT_ID: AboutContent = {
  headline:
    'Membangun sistem end-to-end yang andal dan skalabel di seluruh siklus pengembangan perangkat lunak.',
  paragraphs: [
    'Saya Muhammad Nabil, seorang Software Engineer dengan pengalaman lebih dari satu tahun mengembangkan aplikasi web dan mobile full-stack, terbiasa mengelola sistem secara end-to-end di seluruh SDLC—mulai dari perancangan sistem dan pipeline CI/CD otomatis hingga deployment produksi. Didukung logika pemrograman yang kuat dan kemampuan adaptasi tinggi, saya bekerja efektif baik secara mandiri maupun dalam tim kolaboratif, bahkan di bawah tenggat waktu ketat.',
    'Dengan fondasi kuat pada Object-Oriented Programming (OOP) dan pengembangan multi-bahasa—termasuk Java, PHP (Laravel), JavaScript/TypeScript, React, dan React Native—serta pengalaman langsung dengan database relasional seperti PostgreSQL dan MySQL, saya berfokus menulis kode yang bersih dan mudah dipelihara lintas sistem operasi untuk menghadirkan solusi perbankan dan enterprise yang andal.',
  ],
  highlights: [
    { label: 'Peran', value: 'Software Engineer' },
    { label: 'Fokus', value: 'Full-Stack Web & Mobile' },
    { label: 'Kekuatan Utama', value: 'UI Craft & API Skalabel' },
  ],
};

export const SKILL_CATEGORY_ID: Record<string, string> = {
  Frontend: 'Frontend',
  Backend: 'Backend',
  Database: 'Basis Data',
  'Server & Infrastructure': 'Server & Infrastruktur',
  'Operating Systems': 'Sistem Operasi',
  Tools: 'Perangkat & Tools',
};

export const SOFT_SKILLS_ID: Record<string, string> = {
  Communication: 'Komunikasi',
  Teamwork: 'Kerja Sama Tim',
  Adaptability: 'Adaptabilitas',
  'English (Active / Conversational)': 'Bahasa Inggris (Aktif / Percakapan)',
};

const EXPERIENCE_EN: Record<
  string,
  { heading?: string; summary: string; highlights: string[] }
> = {
  'exp-kuraflow': {
    summary:
      'Designed and built the Kuraflow-in web and mobile applications end-to-end with a modern full-stack architecture using Agile methodology.',
    highlights: [
      'Built the web interface with React.js and the mobile app with React Native.',
      'Developed Node.js & Express.js REST APIs, MySQL relational schemas, and Nginx & Redis optimizations.',
    ],
  },
  'exp-edutech-festival': {
    heading: 'Edutech Festival BTIKP Southeast Sulawesi',
    summary:
      'Independently developed the official Edutech Festival BTIKP Southeast Sulawesi 2026 platform for 17 regencies/cities, including committee and jury portals.',
    highlights: [
      'Built an interactive React.js & TypeScript frontend paired with a Laravel backend using Hybrid SDLC.',
      'Configured Docker, Nginx, Redis, and MySQL deployment for stable performance throughout the event.',
    ],
  },
  'exp-media-belajar': {
    heading: 'Digital Learning Media — Southeast Sulawesi Province',
    summary:
      'Built and maintained the Southeast Sulawesi provincial digital learning portal using Agile methodology.',
    highlights: [
      'Developed PHP & MySQL backend services for managing online learning materials.',
      'Optimized infrastructure with Nginx, Redis, Docker, and Cloudflare for fast and secure delivery.',
    ],
  },
  'exp-spmb': {
    heading:
      'SPMB SULTRA 2026 — Southeast Sulawesi Provincial Education & Culture Office',
    summary:
      'Led a 3-person team with CV. Berdaya Mediatama to build SPMB SULTRA 2026 serving ~60,000 users across 398 schools (274 high schools & 124 vocational schools) with zero downtime.',
    highlights: [
      'Developed the student registration portal & dashboards (SMA/SMK), school operator dashboard, and superadmin dashboard.',
      'Delivered a Waterfall architecture using React.js, TypeScript, Laravel, MySQL, Nginx, Redis, Docker, and Cloudflare.',
    ],
  },
  'exp-sikap': {
    heading: 'SIKAP (Employee Promotion Information System)',
    summary:
      'Led development with CV. ANOA NUSANTARA SOLUSI to build the Employee Promotion Information System (SIKAP) and admin dashboard for the Southeast Sulawesi Provincial Education Office.',
    highlights: [
      'Built the SIKAP employee portal (Desktop & Mobile) and admin verification dashboard.',
      'Integrated React.js & TypeScript frontend with Laravel, MySQL, Nginx, Redis, Docker, and Cloudflare.',
    ],
  },
  'exp-web-dikbud-anoa': {
    heading:
      'Official Website & Dashboard — Southeast Sulawesi Provincial Education Office',
    summary:
      'Managed and built the official profile website and content management dashboard for the Southeast Sulawesi Provincial Education Office with CV. ANOA NUSANTARA SOLUSI.',
    highlights: [
      'Led a 3-person team to build the public profile portal and admin dashboard.',
      'Ensured on-schedule feature integration following the Waterfall methodology.',
    ],
  },
  'exp-redesign-dikbud': {
    heading:
      'Official Website Re-Design — Provincial Education & Culture Office',
    summary:
      'Redesigned the visual interface and user experience of the Provincial Education & Culture Office official website with a 4-person team.',
    highlights: [
      'Improved information hierarchy, responsive layout, and visual consistency across the official portal.',
      'Collaborated with the team to ensure clean and fast design implementation.',
    ],
  },
};

const PROJECT_EN: Record<
  string,
  {
    title?: string;
    tagline?: string;
    summary: string;
    details?: string[];
    highlightsHeading?: string;
    highlights: string[];
    closingNote?: string;
    slides?: {
      stage?: string;
      title: string;
      description: string;
      collageMoreLabel?: string;
    }[];
  }
> = {
  'kuraflow-web': {
    summary:
      'Kuraflow-in web application designed to manage operational workflows and data in a structured, efficient way, integrated with its mobile counterpart.',
    highlights: [
      'Responsive React.js frontend connected to Node.js & Express.js REST APIs.',
      'Relational data storage with MySQL delivered via Agile SDLC.',
    ],
    slides: [
      {
        stage: 'Planning',
        title: 'Planning & Workflow Design',
        description:
          'Defined feature requirements, sprint backlog, and cashflow/operational workflows for Kuraflow-in using Agile.',
      },
      {
        stage: 'Development',
        title: 'Development (Code Implementation)',
        description:
          'Iterative full-stack development using React.js, Node.js & Express.js REST APIs, and MySQL.',
      },
      {
        stage: 'Production · Website',
        title: 'Kuraflow-in Web Production',
        description:
          'Production web application featuring a real-time dashboard to monitor income, expenses, and workflows.',
      },
      {
        stage: 'Production · Mobile',
        title: 'Kuraflow-in Mobile Production',
        description:
          'Production mobile app synced directly with the Node.js, Express.js, and MySQL backend for on-the-go access.',
      },
    ],
  },
  'edutech-festival': {
    title: 'Edutech Festival BTIKP Southeast Sulawesi',
    summary:
      'Official web platform for Edutech Festival BTIKP Southeast Sulawesi 2026 supporting event information, registration across 17 regencies/cities, committee & jury portals, and Educational Game & Interactive Media competitions.',
    highlights: [
      'Full-stack architecture built with React.js, TypeScript, and Laravel using Hybrid SDLC.',
      'Deployed with Docker, Nginx, Redis, and MySQL for stability and scalability from registration through judging.',
    ],
    slides: [
      {
        stage: 'Planning',
        title: 'Planning & Requirements Analysis',
        description:
          'Requirement alignment with the BTIKP Southeast Sulawesi team covering registration flows, competition categories, and jury scoring criteria.',
      },
      {
        stage: 'Development',
        title: 'Full-Stack Development & Infrastructure',
        description:
          'Built the React.js + TypeScript UI, Laravel & PHP backend, MySQL database, and Docker container environment iteratively via Hybrid SDLC.',
      },
      {
        stage: 'Launching',
        title: 'Official Portal Launch — Edutech Festival 2026',
        description:
          'Live portal at edutech-festival-btikp.online serving participants from 17 regencies/cities along with the Committee & Jury Portal.',
      },
      {
        stage: 'Launching · Live Usage',
        title: 'Live Usage by Committee & Jury',
        description:
          'Accessed in real time on tablets by judges and committee members during on-site verification and evaluation.',
      },
      {
        stage: 'Launching · Event',
        title: 'Festival Execution & Awarding',
        description:
          'Documentation of EduTech Creative Festival BTIKP 2026 with participants and winners of Educational Games and Interactive Learning Media.',
      },
    ],
  },
  'media-belajar': {
    title: 'Digital Learning Media — Southeast Sulawesi Province',
    summary:
      'Provincial digital learning media portal for Southeast Sulawesi enabling easy online access to teaching materials and learning resources.',
    highlights: [
      'Lightweight, reliable PHP and MySQL backend for students and teachers.',
      'Optimized with Nginx, Redis, Docker, and Cloudflare for security and fast content delivery.',
    ],
    slides: [
      {
        stage: 'Development',
        title: 'Development (Code Implementation)',
        description:
          'Developed the Digital Learning Media portal with PHP and MySQL, containerized with Docker and protected by Cloudflare via Agile SDLC.',
      },
      {
        stage: 'Production',
        title: 'Production — Digital Learning Portal',
        description:
          'Live portal at media-belajar.btikpsultra.online helping teachers and students across Southeast Sulawesi access online learning materials.',
      },
      {
        stage: 'Launching',
        title: 'Official Launch — Media Belajar Digital Sultra',
        description:
          'Official launch documentation for the Southeast Sulawesi Provincial Education & Culture Office digital learning portal.',
      },
    ],
  },
  'spmb-sultra': {
    tagline: 'From a single document to a large-scale production system.',
    summary:
      'SPMB SULTRA 2026 is one of the largest projects we built as a 3-person team. Starting from a single document and discussions with the Southeast Sulawesi Provincial Education Office, we built a modern, easy-to-use system accessible across desktops, tablets, and smartphones.',
    details: [
      'The system was engineered to serve approximately 60,000 users across 398 schools—comprising 274 senior high schools (SMA) and 124 vocational schools (SMK)—the largest scale we have handled.',
    ],
    highlightsHeading: 'Key Outcomes Achieved',
    highlights: [
      'Ran smoothly throughout the entire admissions period with zero server downtime.',
      'Saved tens of millions of rupiah in server costs through efficient resource optimization.',
      'Accessible seamlessly across devices, from desktop computers to smartphones.',
      'Streamlined school operators’ work with dedicated student data management features.',
      'Modern, clean interface that is easy to understand and operate.',
      'Supported a more transparent and accountable admissions process.',
    ],
    closingNote:
      'For us, project success is not just about shipping code—it is about delivering a reliable system that simplifies daily work and creates real impact for tens of thousands of users.',
    slides: [
      {
        stage: 'Planning',
        title: 'Planning & Requirements Analysis',
        description:
          'Scoped SPMB 2026 requirements with stakeholders to map admissions workflows for SMA, SMK, and SLB across Southeast Sulawesi.',
      },
      {
        stage: 'System Design',
        title: 'System Design (UML)',
        description:
          'Modeled the system using UML (Use Case, Sequence, Class, and Activity Diagrams) for multi-role access (Students, School Operators, Superadmin).',
      },
      {
        stage: 'Development',
        title: 'Development (Code Implementation)',
        description:
          'Built the React.js & TypeScript frontend and Laravel & MySQL backend with Docker, Nginx, Redis, and Cloudflare.',
      },
      {
        stage: 'Testing',
        title: 'Testing',
        description:
          'End-to-end functional testing of student registration, document uploads, and school operator verification prior to evaluation.',
      },
      {
        stage: 'Evaluation · Day 1',
        title: 'Day 1 Implementation Evaluation',
        description:
          'First-day evaluation reviewing test results, feature completeness, and operational feedback prior to production launch.',
      },
      {
        stage: 'Evaluation · Day 2',
        title: 'Day 2 Implementation Evaluation',
        description:
          'Second-day follow-up evaluation verifying all refinements so the system was ready for production rollout.',
      },
      {
        stage: 'Production',
        title: 'Production — Official SPMB 2026 Portal',
        description:
          'Launched the main SPMB 2026 portal for Southeast Sulawesi featuring guidelines, support desk, and online registration.',
      },
      {
        stage: 'Production',
        title: 'Production — Landing Page, SMA, SMK & Operator Dashboards',
        description:
          'Responsive cross-device views (Mobile, Tablet, Desktop) for the Landing Page, SMA Student Dashboard, SMK Student Dashboard, and Operator Dashboard.',
      },
      {
        stage: 'Technical Training',
        title: 'Application Technical Training (Bimtek)',
        description:
          'Hands-on onboarding and technical training for school operators and administrators prior to public opening.',
      },
      {
        stage: 'Maintenance',
        title: 'Maintenance',
        description:
          'Ongoing maintenance, server performance monitoring, and rapid technical support throughout the admissions window.',
      },
      {
        stage: 'MPLS Execution',
        title: 'MPLS Execution Across 398 Schools in Southeast Sulawesi',
        description:
          'Documentation of post-SPMB student orientation (MPLS) across 398 schools (274 SMA & 124 SMK, ~60,000 users), highlighting 4 school snapshots plus 394 other schools across the province.',
        collageMoreLabel: 'other schools (274 SMA & 124 SMK)',
      },
    ],
  },
  'sikap-pegawai': {
    title: 'SIKAP (Employee Promotion Information System)',
    summary:
      'Web-based employee promotion information system streamlining submissions, document verification, and promotion status tracking for the Southeast Sulawesi Provincial Education & Culture Office.',
    highlights: [
      'SIKAP employee portal for submitting applications, uploading documents, and tracking promotion status (Desktop & Mobile).',
      'SIKAP admin dashboard for tiered document verification, validation, and personnel management.',
    ],
    slides: [
      {
        stage: 'Planning',
        title: 'Planning & Requirements Analysis',
        description:
          'Mapped business requirements and civil servant promotion workflows with the Southeast Sulawesi Provincial Education Office.',
      },
      {
        stage: 'System Design',
        title: 'System Design (UML)',
        description:
          'Designed the system using UML (Use Case, Sequence, Class, and Activity Diagrams) and relational schemas for personnel and SK records.',
      },
      {
        stage: 'Development',
        title: 'Development (Code Implementation)',
        description:
          'Implemented the React.js & TypeScript frontend, Laravel & PHP REST API, MySQL database, Docker containers, and Cloudflare security.',
      },
      {
        stage: 'Testing',
        title: 'Testing',
        description:
          'Functional testing across employee submissions, document uploads, SK validation, and admin role permissions.',
      },
      {
        stage: 'Evaluation',
        title: 'Evaluation',
        description:
          'Evaluated testing outcomes and finalized document verification workflow adjustments before production release.',
      },
      {
        stage: 'Production · Employee',
        title: 'SIKAP Employee Dashboard (Desktop)',
        description:
          'Desktop employee portal showing rank status, profile completeness, SK document readiness, uploads, and archive management.',
      },
      {
        stage: 'Production · Mobile',
        title: 'SIKAP Employee Dashboard (Mobile)',
        description:
          'Responsive mobile interface allowing employees to monitor promotion progress anytime from their smartphones.',
      },
      {
        stage: 'Production · Admin',
        title: 'SIKAP Admin Dashboard',
        description:
          'Centralized admin panel for verifying employee submissions, managing service content, and monitoring personnel data.',
      },
      {
        stage: 'Training · 1',
        title: 'Technical Training Session 1 (Bimtek)',
        description:
          'Onboarding and technical training on operating SIKAP for administrators and staff representatives.',
      },
      {
        stage: 'Training · 2',
        title: 'Technical Training Session 2 (Bimtek)',
        description:
          'Hands-on practice covering submission workflows, document verification, and operational troubleshooting.',
      },
    ],
  },
  'website-profil-dikbud': {
    title:
      'Official Website & Dashboard — Southeast Sulawesi Provincial Education Office',
    summary:
      'Official profile website and content management dashboard for the Southeast Sulawesi Provincial Education & Culture Office covering public information, news, agendas, services, PPID, and legal documents.',
    highlights: [
      'Responsive public profile portal for departments, services, news, announcements, and PPID.',
      'Centralized admin dashboard for structured and effortless website content management.',
    ],
    slides: [
      {
        stage: 'Planning',
        title: 'Planning & Requirements Analysis',
        description:
          'Planned information architecture, public portal scope, and content management needs with the Provincial Education Office.',
      },
      {
        stage: 'System Design',
        title: 'System Design (UML)',
        description:
          'Modeled the profile portal and admin dashboard with UML (Use Case, Sequence, Class, and Activity Diagrams).',
      },
      {
        stage: 'Development',
        title: 'Development (Code Implementation)',
        description:
          'Built the public profile frontend and admin dashboard integrated with backend APIs and a MySQL relational database.',
      },
      {
        stage: 'Testing',
        title: 'Testing',
        description:
          'Functional testing of all content publishing modules, UI responsiveness, and admin access control prior to launch.',
      },
      {
        stage: 'Production · Profile',
        title: 'Production — Official Profile Website',
        description:
          'Live official profile website of the Southeast Sulawesi Provincial Education & Culture Office at dinas.btikpsultra.online.',
      },
      {
        stage: 'Production · Admin',
        title: 'Production — Admin Dashboard',
        description:
          'Live admin dashboard to manage logos, hero sections, divisions, services, news, agendas, announcements, PPID, and legal products.',
      },
      {
        stage: 'Launching · 1',
        title: 'Profile Website Launch (Session 1)',
        description:
          'Official launch documentation for the Southeast Sulawesi Provincial Education Office Website & Dashboard.',
      },
      {
        stage: 'Launching · 2',
        title: 'Profile Website Launch (Session 2)',
        description:
          'Follow-up launch and operational handover session with leadership of the Provincial Education & Culture Office.',
      },
    ],
  },
  'kuraflow-mobile': {
    summary:
      'Mobile version of Kuraflow-in enabling convenient workflow and operational management directly from Android devices.',
    highlights: [
      'Built with React Native and integrated with Node.js, Express.js, and MySQL.',
      'Designed for a fast, practical mobile user experience.',
    ],
    slides: [
      {
        stage: 'Planning',
        title: 'Planning & Workflow Design',
        description:
          'Defined feature requirements, sprint backlog, and cashflow/operational workflows for Kuraflow-in using Agile.',
      },
      {
        stage: 'Development',
        title: 'Development (Code Implementation)',
        description:
          'Developed the React Native mobile app connected to Node.js & Express.js REST APIs and MySQL.',
      },
      {
        stage: 'Production · Mobile',
        title: 'Kuraflow-in Mobile Production',
        description:
          'Production mobile interface for monitoring daily operational activities and reports directly on Android.',
      },
    ],
  },
};

const SPEAKER_EN: Record<
  string,
  {
    title: string;
    topic: string;
    summary: string;
    description?: string[];
    galleryLabels?: string[];
  }
> = {
  'narasumber-bombana': {
    title: 'AI & Coding Digital Talent Development Workshop',
    topic: 'AI & Coding Workshop',
    summary:
      'Facilitated a hands-on workshop applying Artificial Intelligence (AI) and programming fundamentals to support teaching and productivity.',
    description: [
      'It was an honor to be trusted by BTIKP of the Southeast Sulawesi Provincial Education & Culture Office to lead an AI & Coding workshop for 17 outstanding vocational high school (SMK) teachers across Bombana Regency.',
      'The goal was clear: empower teachers to independently design educational games and Interactive Learning Media (MPI) through a structured flow—understanding AI tool strengths and limitations, shaping creative ideas using the CARE method (Context, Action, Result/Reason, Example) on Day 1, and building and publishing serverless web apps on Day 2.',
      'In just two days, participating teachers successfully built web applications tailored to their subjects, ranging from PC assembly simulators and computer network simulations to Battle Royale educational games.',
      'This digital transformation movement continues to grow—I was also accompanied by two inspiring alumni speakers who have since built digital systems at their own schools, including student attendance and monitoring apps.',
    ],
    galleryLabels: ['Day 1', 'Day 2'],
  },
  'narasumber-kendari': {
    title: 'AI-Based Coding Development Training (ToT)',
    topic: 'Learning Digitalization',
    summary:
      'Shared best practices on AI- and coding-based learning digitalization at the provincial level in Kendari City.',
    description: [
      'From May 18–23, 2026, selected high school (SMA) and vocational school (SMK) teachers from across Southeast Sulawesi gathered for the AI-Based Coding Development Training.',
      'Going beyond theory, this Training of Trainers (ToT) challenged teachers to design engaging interactive educational games tailored to their own subjects.',
      'Leveraging an AI ecosystem including Canva AI, ChatGPT, Google Gemini, Google Anti Gravity, Cursor, Lovable, and Supabase, the intensive 3-day program per level produced remarkable projects—demonstrated live on interactive digital boards on the closing day.',
      'This stands as real proof of educators’ commitment in Southeast Sulawesi to continuously grow their skills and bring digital transformation into the classroom.',
    ],
    galleryLabels: ['Documentation'],
  },
  'narasumber-unaaha': {
    title:
      'Enhancing Teacher Competency in Learning Digitalization through AI and Interactive Technology for Innovative, Creative, and Meaningful Learning',
    topic: 'Learning Digitalization',
    summary:
      'Delivered a session introducing and implementing AI- and coding-driven learning digitalization to strengthen technology competencies at SMK 01 Unaaha.',
    galleryLabels: ['Documentation'],
  },
};

const CERT_GROUP_EN: Record<
  CertificateGroupId,
  { heading: string; description: string }
> = {
  msib: {
    heading: 'MSIB & Certified Independent Study (Kampus Merdeka)',
    description:
      'Graduation and participation certificates from the Kampus Merdeka MSIB Batch 6 program.',
  },
  frontend: {
    heading: 'Front-End & React Web Development',
    description:
      'Modern web interface certifications from HTML/CSS fundamentals to React and Front-End Web Developer Expert.',
  },
  'javascript-backend': {
    heading: 'JavaScript & Back-End Development',
    description:
      'Certifications in modern JavaScript mastery and server-side RESTful API development.',
  },
  foundations: {
    heading: 'Software Engineering, Git & Programming Foundations',
    description:
      'Foundational certifications in software engineering, programming logic, Git/GitHub version control, and developer career readiness.',
  },
  language: {
    heading: 'English Proficiency',
    description: 'English speaking and communication certification.',
  },
};

const CERT_SUMMARY_EN: Record<string, string> = {
  'cert-sib-dicoding-6':
    'Completed the Front-End Web and Back-End Developer training under the SIB Dicoding × Kampus Merdeka Batch 6 program (February 16 – June 30, 2024).',
  'cert-msib-kampus-merdeka-6':
    'Official Kampus Merdeka participation certificate for completing all obligations in the Certified Independent Study Batch 6 program at Dicoding Indonesia.',
  'cert-dicoding-react-fundamental':
    'Built intermediate React web applications with prop validation, routing, component lifecycles, React Hooks, Context, and RESTful API integration.',
  'cert-dicoding-react-web':
    'Built interactive web interfaces using React component architecture, JSX, props, and stateful components.',
  'cert-dicoding-frontend-expert':
    'Industry-standard Front-End Web Expert competencies covering mobile-first design, accessibility, Progressive Web Apps (PWA), automated testing, and web performance optimization.',
  'cert-dicoding-frontend-fundamental':
    'Applied ES6 syntax, Web Components, npm package management, Webpack bundling, and asynchronous REST API communication.',
  'cert-dicoding-frontend-pemula':
    'Covered Browser Object Model (BOM), DOM manipulation, event handling, and client-side persistence with Web Storage.',
  'cert-dicoding-dasar-web':
    'Built semantic web pages with HTML5 and modern responsive layouts using CSS and Flexbox.',
  'cert-dicoding-backend-pemula':
    'Developed Node.js RESTful API services, designed web service endpoints, and performed automated API testing with Postman.',
  'cert-udemy-js-complete':
    'Comprehensive 68.5-hour JavaScript course from fundamentals to expert level: ES6+, OOP, asynchronous JavaScript, and modern web app architecture.',
  'cert-dicoding-dasar-js':
    'Mastered JavaScript fundamentals including data structures, functional programming, OOP, modules, error handling, and asynchronous execution.',
  'cert-dicoding-meniti-karier':
    'Covered software industry roles, competency standards, and career preparation as a professional Software Developer.',
  'cert-dicoding-git-github':
    'Source code management with Git and GitHub including branching, merging, conflict resolution, pull requests, and team workflows.',
  'cert-dicoding-dasar-pengembang-software':
    'Software engineering foundations including requirements identification, program flow design, coding basics, and documentation.',
  'cert-dicoding-logika-pemrograman':
    'Introduction to programming logic, basic logic gates, and computational thinking for systematic problem solving.',
  'cert-tnec-basic-speaking':
    'Completed the Basic Speaking program with Grade A (Excellent) from September 25 – October 25, 2023 at Titik Nol English Course.',
};

export function getLocalizedAbout(
  base: AboutContent,
  lang: Language
): AboutContent {
  return lang === 'id' ? ABOUT_ID : base;
}

export function getLocalizedExperience(
  item: ExperienceItem,
  lang: Language
): ExperienceItem {
  if (lang === 'id') return item;
  const en = EXPERIENCE_EN[item.id];
  if (!en) return item;
  return {
    ...item,
    heading: en.heading ?? item.heading,
    summary: en.summary,
    highlights: en.highlights,
  };
}

export function getLocalizedProject(
  project: ProjectItem,
  lang: Language
): ProjectItem {
  if (lang === 'id') return project;
  const en = PROJECT_EN[project.id];
  if (!en) return project;
  return {
    ...project,
    title: en.title ?? project.title,
    tagline: en.tagline ?? project.tagline,
    summary: en.summary,
    details: en.details ?? project.details,
    highlightsHeading: en.highlightsHeading ?? project.highlightsHeading,
    highlights: en.highlights,
    closingNote: en.closingNote ?? project.closingNote,
    slides: project.slides.map((slide, idx) => {
      const enSlide = en.slides?.[idx];
      if (!enSlide) return slide;
      return {
        ...slide,
        stage: enSlide.stage ?? slide.stage,
        title: enSlide.title,
        description: enSlide.description,
        collageMoreLabel: enSlide.collageMoreLabel ?? slide.collageMoreLabel,
      };
    }),
  };
}

export function getLocalizedSpeaker(
  session: SpeakerSession,
  lang: Language
): SpeakerSession {
  if (lang === 'id') return session;
  const en = SPEAKER_EN[session.id];
  if (!en) return session;
  return {
    ...session,
    title: en.title,
    topic: en.topic,
    summary: en.summary,
    description: en.description ?? session.description,
    galleries: session.galleries.map((g, idx) => ({
      ...g,
      label: en.galleryLabels?.[idx] ?? g.label,
    })),
  };
}

export function getLocalizedCertGroup(
  group: CertificateGroup,
  lang: Language
): CertificateGroup {
  if (lang === 'id') return group;
  const en = CERT_GROUP_EN[group.id];
  return en ? { ...group, ...en } : group;
}

export function getLocalizedCert(
  cert: CertificateItem,
  lang: Language
): CertificateItem {
  if (lang === 'id') return cert;
  const enSummary = CERT_SUMMARY_EN[cert.id];
  return enSummary ? { ...cert, summary: enSummary } : cert;
}
