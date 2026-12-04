export type ProjectStatusGroup =
  | 'Live Products'
  | 'Community Initiatives'
  | 'Development Projects'
  | 'Experiments'
  | 'Concepts';

export type ProjectCategory =
  | 'All Projects'
  | 'Web Applications'
  | 'Productivity Tools'
  | 'Android Applications'
  | 'Cybersecurity'
  | 'Game Development'
  | 'Experiments';

export type ProjectFilterCategory = Exclude<ProjectCategory, 'All Projects'>;

export interface ProjectSocialLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  challenges?: string;
  statusGroup: ProjectStatusGroup;
  statusBadge: string;
  filterCategories: ProjectFilterCategory[];
  techStack: string[];
  liveUrl?: string;
  extraUrls?: Array<{ label: string; url: string }>;
  githubUrl?: string;
  socialLinks?: ProjectSocialLink[];
  role?: string;
  tagline?: string;
  highlights: string[];
  accentColor: string;
  image: string;
  imageAlt: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  position: string;
  tag: string;
  description: string;
  highlights: string[];
}

export interface ImpactItem {
  id: string;
  title: string;
  description: string;
  category: string;
  iconName: 'layers' | 'wrench' | 'file-text' | 'shield' | 'cloud' | 'briefcase';
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

export const GITHUB_PROFILE_URL = 'https://github.com/officialhazim42';

export const PERSONAL_INFO = {
  fullName: 'HAZIM BASHIR FAQEER',
  brandName: 'HAZIM BASHIR',
  logoMark: 'HAZIM.',
  professionalTitle: 'Software Developer | Android Developer | Digital Product Creator',
  motto: 'Imagine. Build. Innovate.',
  tagline: 'Engineering Digital Experiences. Creating Technology That Matters.',
  location: 'Ganderbal, Jammu & Kashmir, India.',
  email: 'hazimbashir.dev@gmail.com',
  instagramHandle: '@officialhazim42',
  instagramUrl: 'https://www.instagram.com/officialhazim42/',
  githubHandle: 'officialhazim42',
  githubUrl: GITHUB_PROFILE_URL,
  identities: [
    'Independent Software Developer',
    'Android Developer',
    'Web Application Developer',
    'Digital Product Creator',
    'Technology Enthusiast',
    'Co-Founder & Digital Entrepreneur',
  ],
  founderRole: 'Co-Founder: Net Gallery HB',
  coFounderRole: 'Co-Founder: CyberGuard YUVA',
  orgTagline: 'Secure • Educate • Empower.',
  heroHeading: 'Turning Ideas Into Digital Experiences.',
  heroIntro:
    "I'm an independent software developer and digital product creator passionate about building meaningful applications, innovative web experiences, and technology-driven solutions.",
  aboutHeading: 'Not Just Writing Code. Building Possibilities.',
  aboutParagraphs: [
    "I'm Hazim Bashir Faqeer, a software developer and technology enthusiast from Ganderbal, Jammu & Kashmir, India. My journey revolves around transforming ideas into useful digital products and experiences.",
    'I enjoy exploring modern development technologies, building web applications, developing Android experiences, and creating practical tools that simplify everyday digital tasks.',
    'Through independent projects and entrepreneurial initiatives, I aim to build accessible, meaningful, and user-focused technology.',
    'I believe great software is a combination of thoughtful engineering, exceptional design, and real-world usefulness.',
  ],
  contactHeading: "Let's Build Something Meaningful.",
  contactDescription:
    "Have an idea, a project, or an opportunity to collaborate? Let's turn it into something extraordinary.",
};

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  'All Projects',
  'Web Applications',
  'Productivity Tools',
  'Android Applications',
  'Cybersecurity',
  'Game Development',
  'Experiments',
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pdfshub',
    number: '01',
    title: 'PDFSHUB',
    subtitle: '33-in-1 Browser-Based PDF Utility Platform',
    categoryLabel: 'Productivity / Web Application',
    description:
      'A free online PDF utility platform providing 33 tools for document conversion, compression, editing, organization, and management—processed client-side.',
    longDescription:
      'PDFSHUB brings together 33 specialized PDF utilities in a fast, privacy-first web interface. Documents are processed directly in the browser without requiring sign-ups or server uploads, removing friction from everyday document workflows.',
    problem:
      'Everyday PDF tasks like merging, splitting, compressing, and converting often force users onto cluttered websites with paywalls, watermarks, or server upload privacy concerns.',
    solution:
      'Engineered a unified 33-tool browser-based PDF suite that executes document operations locally with a clean, fast-access interface.',
    challenges:
      'Coordinating 33 distinct document workflows in a single responsive interface while keeping client-side execution fast and intuitive.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Product',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Client-Side PDF', 'UI/UX'],
    liveUrl: 'https://pdfshub.smartstores.in/',
    highlights: [
      '33 dedicated PDF tools in one platform',
      'Document conversion, compression, editing, and organization',
      '100% browser-based processing with zero sign-up required',
    ],
    accentColor: '#38BDF8',
    image: '/images/projects/pdfshub.png',
    imageAlt: 'PDFSHUB live web interface showing 33 browser-based PDF tools',
  },
  {
    id: 'chroma-studio',
    number: '02',
    title: 'CHROMA STUDIO',
    subtitle: 'Color Exploration & Design Engineering Toolkit',
    categoryLabel: 'Design Tools / Web Application',
    description:
      'An advanced color exploration and color-code toolkit featuring HEX, RGB, CMYK conversion, palette generation, gradient creation, image color extraction, and contrast checking.',
    longDescription:
      'Chroma Studio is a privacy-first color intelligence platform inspired by modern professional design systems. Built with React and TypeScript, it runs 100% client-side with offline-friendly PWA capabilities.',
    problem:
      'Designers and frontend developers frequently switch between separate tabs for color conversion, WCAG contrast checks, palette generation, and image color sampling.',
    solution:
      'Built an all-in-one client-side color workspace supporting HEX, RGB, and CMYK exploration, palette & gradient generation, shades/tints, image pixel sampling, and accessibility contrast checking.',
    challenges:
      'Ensuring accurate color-space conversions and real-time Canvas-based image color extraction without external API dependencies.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Product',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Canvas API', 'Offline PWA'],
    liveUrl: 'https://chroma-studio.surge.sh/',
    extraUrls: [
      { label: 'Cloudflare Pages Mirror', url: 'https://chroma-studio-75d.pages.dev/' },
    ],
    highlights: [
      'HEX, RGB & CMYK color conversion, shades, and tints',
      'Palette generation, gradient creation & image color extraction',
      'WCAG contrast checking & offline-friendly PWA experience',
    ],
    accentColor: '#A855F7',
    image: '/images/projects/chroma-studio.png',
    imageAlt: 'Chroma Studio live web interface for color exploration and palette generation',
  },
  {
    id: 'lifetools',
    number: '03',
    title: 'LIFETOOLS',
    subtitle: '633-Tool All-in-One Digital Productivity Platform',
    categoryLabel: 'Productivity / Digital Tools',
    description:
      'A comprehensive, client-side digital utility platform featuring 633 functional tools across 20 categories—engineered for speed, offline reliability, and privacy.',
    longDescription:
      'LifeTools curates 633 client-side utilities across 20 categories into one cohesive platform so users can handle everyday calculations, conversions, text/developer utilities, and productivity workflows without bloat.',
    problem:
      'Simple everyday digital tasks are scattered across dozens of ad-heavy, slow single-purpose websites.',
    solution:
      'Architected a modular, offline-capable React + TypeScript utility platform delivering 633 client-side tools with consistent UI and zero server tracking.',
    challenges:
      'Organizing 633 distinct tools across 20 categories with fast client-side search, clean navigation, and reliable automated testing.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Product',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'pdf-lib', 'Surge'],
    liveUrl: 'https://lifetools.surge.sh/',
    highlights: [
      '633 functional client-side tools across 20 categories',
      'Offline reliability and privacy-first local execution',
      'Fast, responsive interface across desktop and mobile',
    ],
    accentColor: '#F59E0B',
    image: '/images/projects/lifetools.png',
    imageAlt: 'LifeTools live web interface showcasing multi-category digital productivity tools',
  },
  {
    id: 'cyberguard-yuva',
    number: '04',
    title: 'CYBERGUARD YUVA',
    subtitle: 'Youth Cyber Defense & Digital Safety Initiative',
    categoryLabel: 'Cybersecurity / Community Initiative',
    description:
      'A youth-focused cybersecurity awareness initiative dedicated to educating, empowering, and encouraging responsible digital practices.',
    longDescription:
      'Co-Founded as a youth-led cybersecurity awareness initiative, CyberGuard YUVA equips students and communities with practical cyber hygiene knowledge, scam awareness, and responsible technology habits.',
    problem:
      'Rapid smartphone and internet adoption among youth has outpaced practical awareness of digital safety, phishing, and online hygiene.',
    solution:
      'Built an accessible digital presence and community outreach initiative centered on education, practical cyber safety resources, and youth empowerment.',
    statusGroup: 'Community Initiatives',
    statusBadge: 'Co-Founder • Live',
    filterCategories: ['Web Applications', 'Cybersecurity'],
    role: 'Co-Founder',
    tagline: 'Secure. Educate. Empower.',
    techStack: ['React', 'Tailwind CSS', 'Vercel', 'Cyber Awareness'],
    liveUrl: 'https://cyberguard-yuva.vercel.app/',
    socialLinks: [
      { label: 'Instagram', url: 'https://www.instagram.com/cyberguardyuva/' },
      { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61593121156702' },
      { label: 'X (Twitter)', url: 'https://x.com/cyberguard_yuva' },
    ],
    highlights: [
      'Co-Founded youth cybersecurity awareness initiative',
      'Mission: Secure. Educate. Empower.',
      'Active community presence across web, Instagram, Facebook & X',
    ],
    accentColor: '#10B981',
    image: '/images/projects/cyberguard-yuva.png',
    imageAlt: 'CyberGuard YUVA live website promoting youth cybersecurity awareness',
  },
  {
    id: 'netgalleryhb',
    number: '05',
    title: 'NET GALLERY HB',
    subtitle: 'Digital Services & Printing Platform',
    categoryLabel: 'Digital Services / Business & Entrepreneurship',
    description:
      'Net Gallery HB is a digital services and printing platform based in Ganderbal, Jammu & Kashmir, providing convenient access to digital application assistance, documentation services, professional printing, photography, and customized products.',
    longDescription:
      'Net Gallery HB is a digital services and printing platform based in Ganderbal, Jammu & Kashmir, providing convenient access to digital application assistance, documentation services, professional printing, photography, and customized products.\n\nAs Co-Founder, I am associated with this initiative focused on making useful digital and printing services more accessible to the community.',
    problem:
      'Local communities often face friction accessing reliable digital application assistance, documentation, photography, and quality printing under one roof.',
    solution:
      'As Co-Founder, associated with Net Gallery HB to make useful digital application assistance, documentation services, professional printing, photography, and customized products more accessible to the community.',
    statusGroup: 'Community Initiatives',
    statusBadge: 'CO-FOUNDER • Live',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    role: 'CO-FOUNDER',
    tagline: 'Net Gallery HB — Digital Services & Printing Platform.',
    techStack: ['Digital Services', 'Documentation', 'Professional Printing', 'Photography', 'Vercel'],
    liveUrl: 'https://net-gallery-hb.vercel.app/',
    socialLinks: [
      { label: 'Instagram Profile', url: 'https://www.instagram.com/netgalleryhb/' },
    ],
    highlights: [
      'Co-Founder of Net Gallery HB in Ganderbal, Jammu & Kashmir',
      'Digital application assistance, documentation, and photography services',
      'Professional printing and customized products for the community',
    ],
    accentColor: '#0EA5E9',
    image: '/images/projects/netgalleryhb.png',
    imageAlt: 'Net Gallery HB official website — digital services and printing platform in Ganderbal',
  },
  {
    id: 'imagehub',
    number: '06',
    title: 'IMAGEHUB',
    subtitle: 'Privacy-First In-Browser Image Manipulation Platform',
    categoryLabel: 'Image Utilities / Web Application',
    description:
      'A production-grade, privacy-first image manipulation platform running 100% locally in the browser—supporting compression, upscaling, subject isolation, cropping, resizing, and format conversion.',
    longDescription:
      'ImageHub delivers fast, installable offline PWA image utilities directly in the browser. Users can compress, upscale, isolate subjects, crop, resize, edit, and convert photographs without uploading files to external servers.',
    problem:
      'Online image editors and converters commonly upload personal photos to remote servers and gate essential tools behind subscriptions.',
    solution:
      'Built an installable, 100% client-side image manipulation suite powered by browser Canvas and local processing.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Product',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API', 'Offline PWA', 'Vercel'],
    liveUrl: 'https://imagehub-beta.vercel.app/',
    highlights: [
      'Compress, upscale, isolate subjects, crop, resize & convert',
      '100% in-browser execution with zero server uploads',
      'Installable offline-capable Progressive Web App',
    ],
    accentColor: '#06B6D4',
    image: '/images/projects/imagehub.png',
    imageAlt: 'ImageHub live web application for in-browser image editing and conversion',
  },
  {
    id: 'video-downloader',
    number: '07',
    title: 'VIDEO DOWNLOADER',
    subtitle: 'Accessible Web-Based Video Utility',
    categoryLabel: 'Web Application',
    description:
      'A web-based video downloading project designed around a simple, clean, and accessible user interface.',
    longDescription:
      'Built with a focus on clarity and ease of use, this web-based video downloading project streamlines media retrieval into a straightforward, distraction-free interface deployed on Netlify.',
    problem:
      'Many web video utilities overwhelm users with intrusive pop-ups and confusing multi-step flows.',
    solution:
      'Designed a clean, single-purpose web interface focused on straightforward URL input and accessibility.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Web App',
    filterCategories: ['Web Applications'],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    liveUrl: 'https://video-download-website.netlify.app/',
    highlights: [
      'Clean, distraction-free web interface',
      'Simple and accessible user flow',
      'Deployed and hosted on Netlify',
    ],
    accentColor: '#F43F5E',
    image: '/images/projects/video-downloader.png',
    imageAlt: 'Video Downloader live web interface deployed on Netlify',
  },
  {
    id: 'advance-image-compressor',
    number: '08',
    title: 'ADVANCE IMAGE COMPRESSOR',
    subtitle: 'Client-Side AVIF, WebP & PDF Image Compressor',
    categoryLabel: 'Image Utilities / Web Application',
    description:
      'A client-side image compressor supporting JPG, PNG, WebP, and AVIF with GIF animation detection, smart naming, theme toggle, and PDF export.',
    longDescription:
      'Developed under Net Gallery HB, Advance Image Compressor runs entirely in the browser using pure HTML, CSS, and JavaScript—giving users real-time quality control, AVIF support, and instant PDF export.',
    problem:
      'Compressing images for web or document portals often requires heavy desktop software or uploading sensitive scans to third-party servers.',
    solution:
      'Created a lightweight glass-UI browser compressor with dynamic quality sliders, AVIF fallback handling, GIF detection, and PDF export.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Product',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'AVIF / WebP', 'Netlify'],
    liveUrl: 'https://advance-images-compressor.netlify.app/',
    highlights: [
      'JPG, PNG, WebP & AVIF compression with smart naming',
      'GIF animation detection & quality indicator slider',
      'Dark/Light theme toggle and direct PDF export',
    ],
    accentColor: '#3B82F6',
    image: '/images/projects/advance-image-compressor.png',
    imageAlt: 'Advance Image Compressor live web interface with quality controls',
  },
  {
    id: 'personal-document-vault',
    number: '09',
    title: 'PERSONAL DOCUMENT VAULT',
    subtitle: 'Wallet-Inspired Private Cloud Document Platform',
    categoryLabel: 'Security / Document Management',
    description:
      'A private document management platform in development, combining a wallet-inspired interface with Neon PostgreSQL, Neon Better Auth, and Cloudflare edge storage.',
    longDescription:
      'Personal Document Vault is an active development project designed to organize and manage important personal documents in a clean, wallet-inspired experience backed by Neon PostgreSQL, Neon Better Auth, Cloudflare R2, Cloudflare Workers, and Cloudflare Pages.',
    problem:
      'Important personal documents (IDs, certificates, records) are often scattered across phone galleries, emails, and unorganized cloud folders.',
    solution:
      'Designing a wallet-inspired personal vault architecture using Neon Better Auth for user authentication, Neon PostgreSQL for structured metadata, and Cloudflare R2 + Workers for edge-delivered storage.',
    challenges:
      'Structuring clean relational schemas alongside private object storage access patterns at the edge.',
    statusGroup: 'Development Projects',
    statusBadge: 'In Development',
    filterCategories: ['Web Applications', 'Productivity Tools', 'Cybersecurity'],
    techStack: [
      'Neon PostgreSQL',
      'Neon Better Auth',
      'Cloudflare R2',
      'Cloudflare Workers',
      'Cloudflare Pages',
    ],
    highlights: [
      'Wallet-inspired document card organization concept',
      'Authentication & metadata on Neon Better Auth & PostgreSQL',
      'Edge-first storage & compute on Cloudflare R2, Workers & Pages',
    ],
    accentColor: '#6366F1',
    image: '/images/projects/vault-cover.png',
    imageAlt: 'Personal Document Vault architecture visual showing Neon and Cloudflare stack',
  },
  {
    id: 'shadow-quest',
    number: '10',
    title: 'SHADOW QUEST: THE LOST WORLD',
    subtitle: 'Mobile Offline Exploration & Adventure Game Concept',
    categoryLabel: 'Game Development / Interactive Experience',
    description:
      'An original mobile offline game concept focused on exploration, atmospheric ancient ruins, adventure, and immersive gameplay.',
    longDescription:
      'Shadow Quest: The Lost World is an original mobile game development concept exploring atmospheric world-building, offline-first adventure mechanics, and tactile mobile controls.',
    problem:
      'Many mobile adventure games require constant internet connectivity and heavy microtransactions, disrupting immersive offline play.',
    solution:
      'Conceptualizing a self-contained offline mobile adventure experience centered on exploration, environmental storytelling, and discovery.',
    statusGroup: 'Concepts',
    statusBadge: 'Game Concept',
    filterCategories: ['Game Development', 'Android Applications'],
    techStack: ['Game Design', 'Mobile Offline Concept', 'World Building', 'Interactive UX'],
    highlights: [
      'Original offline-first mobile adventure concept',
      'Focus on exploration and atmospheric ruins',
      'Clearly scoped as an early-stage game development concept',
    ],
    accentColor: '#10B981',
    image: '/images/projects/shadow-quest-cover.png',
    imageAlt: 'Shadow Quest: The Lost World mobile adventure game concept artwork',
  },
  {
    id: 'pdf-all-reader',
    number: '11',
    title: 'PDF READER / ALL READER APP',
    subtitle: 'Android Document Reading & Management Concept',
    categoryLabel: 'Android / Mobile Application',
    description:
      'An Android PDF reading and document management application concept integrating Firebase Authentication and Google Sign-In.',
    longDescription:
      'Designed as a focused Android mobile reading experience, PDF Reader / All Reader App explores clean document viewing, library organization, and account-backed preferences via Firebase Authentication and Google Sign-In.',
    problem:
      'Mobile PDF readers are frequently bloated with ads or lack clean, distraction-free reading and account-synced organization.',
    solution:
      'Prototyping an Android document reader architecture paired with Firebase Authentication and Google Sign-In for personalized document management.',
    statusGroup: 'Concepts',
    statusBadge: 'Android Concept',
    filterCategories: ['Android Applications', 'Productivity Tools'],
    techStack: ['Android Development', 'Firebase Auth', 'Google Sign-In', 'Mobile UI/UX'],
    highlights: [
      'Unified Android PDF & document reader concept',
      'Firebase Authentication & Google Sign-In integration',
      'Clean, distraction-free mobile reading layout',
    ],
    accentColor: '#22D3EE',
    image: '/images/projects/pdf-reader-cover.png',
    imageAlt: 'PDF Reader / All Reader App Android concept mockup with Firebase Auth',
  },
  {
    id: 'passportsize-photo-maker',
    number: '12',
    title: 'PASSPORTSIZE PHOTO MAKER',
    subtitle: 'Browser-Based Passport Photo Preparation Utility',
    categoryLabel: 'Web Utility / Experiment',
    description:
      'A practical browser utility for preparing passport-size photographs and print-ready layouts using HTML, CSS, and JavaScript.',
    longDescription:
      'Built to simplify quick passport-size photo preparation in the browser without requiring desktop photo editing suites.',
    problem:
      'Preparing standard passport-size photo sheets for applications and printing typically requires manual resizing in complex editors.',
    solution:
      'Created a lightweight web utility for cropping and arranging passport-size photo layouts directly in the browser.',
    statusGroup: 'Experiments',
    statusBadge: 'GitHub Project',
    filterCategories: ['Experiments', 'Web Applications'],
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    highlights: [
      'Client-side passport photo sizing workflow',
      'Zero external backend dependencies',
      'Open-source repository on GitHub',
    ],
    accentColor: '#38BDF8',
    image: '/images/projects/passport-photo-cover.png',
    imageAlt: 'Passportsize Photo Maker visual cover showing 35x45mm photo layout grid',
  },
  {
    id: 'text-to-audio-converter',
    number: '13',
    title: 'VOICECRAFTX (TEXT-TO-AUDIO CONVERTER)',
    subtitle: 'Client-Side Text-to-Speech Studio & Audio Exporter',
    categoryLabel: 'Audio Utilities / Web Application',
    description:
      'A privacy-first, 100% client-side text-to-speech studio that converts text and .txt scripts into natural speech with speed/pitch controls, live word highlighting, voice library, batch queue, and WAV/MP3/WebM export.',
    longDescription:
      'VoiceCraftX (Text-to-Audio Converter) is an accessible, zero-account browser text-to-speech studio powered by the Web Speech API and client-side audio encoding. Users can write or import .txt scripts, customize speed and pitch, follow live word highlighting in Reading Mode, manage a searchable Voice Library, run a Batch Queue, and export audio directly to WAV, MP3, or WebM.',
    problem:
      'Converting written text or scripts into downloadable audio files often requires paid cloud TTS subscriptions or uploading private text to third-party servers.',
    solution:
      'Engineered a 100% client-side text-to-speech studio with Web Speech API playback, prosody controls, batch queuing, accessibility features, and local WAV/MP3/WebM export.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Product',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Web Speech API', 'WAV / MP3 / WebM', 'Surge'],
    liveUrl: 'https://voicecraftx.surge.sh/',
    githubUrl: 'https://github.com/officialhazim42/Text-to-Audio-Converter',
    highlights: [
      '100% client-side text-to-speech with speed, pitch & live word highlighting',
      'Voice Library, Batch Queue (.txt import), and Reading Mode',
      'Direct browser export to WAV, MP3, and WebM formats',
    ],
    accentColor: '#C084FC',
    image: '/images/projects/text-to-audio-cover.png',
    imageAlt: 'VoiceCraftX live web application for client-side text-to-speech conversion and audio export',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Interfaces, Design Systems & Interactive Web Apps',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Serverless APIs, Auth & Application Logic',
    items: ['Node.js', 'Cloudflare Workers', 'Neon Better Auth', 'Firebase Auth', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & Cloud Data Persistence',
    items: ['PostgreSQL', 'Neon', 'Supabase', 'Firebase', 'Cloudflare R2'],
  },
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    subtitle: 'Edge Networks, Object Storage & Hosting',
    items: ['Cloudflare Workers', 'Cloudflare Pages', 'Cloudflare R2', 'Vercel', 'Netlify', 'Surge'],
  },
  {
    id: 'android',
    title: 'Android Development',
    subtitle: 'Mobile Experiences & Document Apps',
    items: ['Android Development', 'Mobile UI/UX', 'Firebase Integration', 'Google Sign-In', 'Offline-First UX'],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    subtitle: 'Version Control, Testing & Engineering Workflows',
    items: ['Git', 'GitHub', 'GitHub CLI', 'npm', 'Playwright', 'AI-Assisted Development'],
  },
  {
    id: 'devops',
    title: 'Deployment & DevOps',
    subtitle: 'CI/CD, Production Hosting & Browser Automation',
    items: ['Vercel Deployments', 'Netlify CI', 'Cloudflare Pages', 'Git Workflows', 'Automated Testing'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'netgalleryhb',
    organization: 'NET GALLERY HB',
    position: 'Co-Founder',
    tag: 'Digital Services / Business & Entrepreneurship',
    description:
      'Net Gallery HB is a digital services and printing platform based in Ganderbal, Jammu & Kashmir, providing convenient access to digital application assistance, documentation services, professional printing, photography, and customized products. As Co-Founder, I am associated with this initiative focused on making useful digital and printing services more accessible to the community.',
    highlights: [
      'Digital application assistance & documentation services',
      'Professional printing, photography & customized products',
      'Making useful digital & printing services accessible in Ganderbal',
    ],
  },
  {
    id: 'cyberguard',
    organization: 'CYBERGUARD YUVA',
    position: 'Co-Founder',
    tag: 'Youth Cybersecurity Awareness Initiative',
    description:
      'Co-Founded a youth-focused cybersecurity awareness initiative dedicated to educating, empowering, and encouraging responsible digital practices.',
    highlights: [
      'Mission: Secure. Educate. Empower.',
      'Youth digital safety & cyber hygiene advocacy',
      'Community outreach across web and social channels',
    ],
  },
  {
    id: 'independent-software',
    organization: 'INDEPENDENT SOFTWARE DEVELOPMENT',
    position: 'Software Developer / Product Creator',
    tag: 'Web Platforms & Android Applications',
    description:
      'Designing and shipping privacy-first web applications, client-side utility suites, cloud-backed platforms, and Android application concepts.',
    highlights: [
      'Built live platforms including PDFSHub, Chroma Studio, LifeTools & ImageHub',
      'Full-stack & edge exploration with Neon PostgreSQL and Cloudflare',
      'Android application concepts with Firebase & Google Sign-In',
    ],
  },
  {
    id: 'personal-projects',
    organization: 'PERSONAL DIGITAL PROJECTS',
    position: 'Independent Developer',
    tag: 'Open-Source Tools & Product Experiments',
    description:
      'Continuously experimenting with modern frontend frameworks, browser APIs, and practical everyday utilities shared publicly on GitHub.',
    highlights: [
      '15+ public repositories on GitHub (@officialhazim42)',
      'Offline-capable PWAs and zero-backend browser utilities',
      'Focus on clean UX, performance, and real-world usefulness',
    ],
  },
];

export const IMPACT_HIGHLIGHTS: ImpactItem[] = [
  {
    id: 'pdfshub-impact',
    title: '33-Tool PDF Platform',
    description:
      'Built and launched PDFSHUB—a comprehensive browser-based PDF utility suite for document conversion, compression, and organization.',
    category: 'Live Product',
    iconName: 'file-text',
  },
  {
    id: 'lifetools-impact',
    title: '633+ Client-Side Utilities',
    description:
      'Engineered LifeTools with 633 functional tools across 20 categories, alongside Chroma Studio and ImageHub for designers and creators.',
    category: 'Digital Ecosystem',
    iconName: 'layers',
  },
  {
    id: 'cyberguard-impact',
    title: 'CyberGuard YUVA Co-Founder',
    description:
      'Co-Founded a youth cybersecurity awareness initiative empowering communities with safer, more responsible digital habits.',
    category: 'Leadership',
    iconName: 'shield',
  },
  {
    id: 'netgallery-impact',
    title: 'Co-Founder – Net Gallery HB',
    description:
      'Associated as Co-Founder with Net Gallery HB in Ganderbal, Jammu & Kashmir, providing digital application assistance, documentation, printing, photography, and customized products.',
    category: 'Business & Entrepreneurship',
    iconName: 'briefcase',
  },
  {
    id: 'cloud-arch',
    title: 'Edge & Cloud Architecture',
    description:
      'Architecting Personal Document Vault with Neon PostgreSQL, Neon Better Auth, Cloudflare R2, Workers, and Pages.',
    category: 'Engineering',
    iconName: 'cloud',
  },
  {
    id: 'utility-craft',
    title: 'Privacy-First Engineering',
    description:
      'Committed to client-side processing, offline PWA reliability, and accessible tools that respect user privacy.',
    category: 'Philosophy',
    iconName: 'wrench',
  },
];

export const GITHUB_FALLBACK_REPOS: GitHubRepoSummary[] = [
  {
    id: 1,
    name: 'lifetools',
    description: 'Comprehensive 633-tool client-side digital utility platform across 20 categories.',
    html_url: 'https://github.com/officialhazim42/lifetools',
    homepage: 'https://lifetools.surge.sh/',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 2,
    name: 'chroma-studio',
    description: 'Privacy-first color intelligence platform and design engineering toolkit.',
    html_url: 'https://github.com/officialhazim42/chroma-studio',
    homepage: 'https://chroma-studio.surge.sh/',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 3,
    name: 'pdfshub',
    description: '33 free browser-based PDF tools with 100% client-side processing.',
    html_url: 'https://github.com/officialhazim42/pdfshub',
    homepage: 'https://pdfshub.smartstores.in/',
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 4,
    name: 'imagehub',
    description: 'Production-grade in-browser image manipulation platform & offline PWA.',
    html_url: 'https://github.com/officialhazim42/imagehub',
    homepage: 'https://imagehub-beta.vercel.app/',
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 5,
    name: 'Advance-Image-Compressor',
    description: 'Advanced web image compressor with AVIF, GIF detection, smart naming & PDF export.',
    html_url: 'https://github.com/officialhazim42/Advance-Image-Compressor',
    homepage: 'https://advance-images-compressor.netlify.app/',
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 6,
    name: 'Passportsize-photo-maker',
    description: 'Browser-based passport-size photo preparation utility.',
    html_url: 'https://github.com/officialhazim42/Passportsize-photo-maker',
    homepage: null,
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
];
