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
    title: 'PDFHub',
    subtitle: '33-in-1 Browser-Based PDF Utility Platform',
    categoryLabel: 'Productivity / Web Application',
    description:
      'Privacy-first Progressive Web App (PWA) offering 33 browser-based PDF tools (merge, split, compress, OCR, convert, sign) running locally in client-side RAM with zero server uploads.',
    longDescription:
      'PDFHub brings together 33 specialized PDF utilities—including merge, split, compress, OCR, convert, and sign—in a fast, privacy-first Progressive Web App. Documents are processed locally in client-side RAM without requiring sign-ups or server uploads.',
    problem:
      'Everyday PDF tasks like merging, splitting, compressing, OCR, and converting often force users onto cluttered websites with paywalls, watermarks, or server upload privacy concerns.',
    solution:
      'Engineered a unified 33-tool browser-based PDF PWA that executes document operations locally in client-side RAM with zero server uploads.',
    challenges:
      'Coordinating 33 distinct document workflows in a single responsive interface while keeping client-side execution fast and intuitive.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Product',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'WebAssembly', 'PWA'],
    liveUrl: 'https://pdfshub.smartstores.in/',
    highlights: [
      '33 browser-based PDF tools (merge, split, compress, OCR, convert, sign)',
      'Runs locally in client-side RAM with zero server uploads',
      'Installable privacy-first Progressive Web App',
    ],
    accentColor: '#38BDF8',
    image: '/images/projects/pdfshub.png',
    imageAlt: 'PDFHub live web interface showing 33 browser-based PDF tools',
  },
  {
    id: 'imagehub',
    number: '02',
    title: 'ImageHub',
    subtitle: '13-Tool Privacy-First In-Browser Image Platform',
    categoryLabel: 'Image Utilities / Web Application',
    description:
      '13 free browser-based image utilities (compress, upscale, format conversion, photo editor, watermark, face blur) processed locally on-device with no sign-up or server uploads.',
    longDescription:
      'ImageHub delivers 13 free in-browser image manipulation utilities directly on your device. Users can compress, upscale, convert formats, edit photos, apply watermarks, and blur faces locally without uploading files to external servers or creating an account.',
    problem:
      'Online image editors and converters commonly upload personal photos to remote servers and gate essential tools behind subscriptions or sign-ups.',
    solution:
      'Built an installable, 100% client-side 13-tool image processing platform powered by local on-device browser execution.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Product',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    techStack: ['Web App', 'Client-Side', 'Image Processing', 'Privacy-First'],
    liveUrl: 'https://imagehub.smartstores.in/',
    highlights: [
      '13 free browser-based utilities (compress, upscale, convert, edit, watermark, face blur)',
      '100% local on-device processing with zero server uploads',
      'No sign-ups or usage limits',
    ],
    accentColor: '#06B6D4',
    image: '/images/projects/imagehub.png',
    imageAlt: 'ImageHub live web application showing 13 free client-side image tools',
  },
  {
    id: 'netgalleryhb',
    number: '03',
    title: 'NetGallery HB',
    subtitle: 'Digital Services & Printing Portal',
    categoryLabel: 'Digital Services / Business & Entrepreneurship',
    description:
      'Digital service portal and online presence for Net Gallery HB Common Service Center (CSC), providing citizens with easy access to e-governance, education, finance, and digital services.',
    longDescription:
      'NetGallery HB is a digital service portal and online presence for Net Gallery HB Common Service Center (CSC) based in Ganderbal, Jammu & Kashmir, providing citizens with convenient access to e-governance, education, finance, documentation, professional printing, photography, and customized products.\n\nAs Co-Founder, I am associated with this initiative focused on making useful digital and civic services more accessible to the community.',
    problem:
      'Citizens often face friction accessing reliable e-governance, education, finance applications, documentation, and quality printing under one roof.',
    solution:
      'As Co-Founder, established a clean web portal and local CSC digital hub connecting citizens to e-governance, documentation, printing, photography, and digital services.',
    statusGroup: 'Community Initiatives',
    statusBadge: 'CO-FOUNDER • Live',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    role: 'CO-FOUNDER',
    tagline: 'Net Gallery HB — Digital Services & Printing Platform.',
    techStack: ['Web Portal', 'Digital Services', 'Civic Tech', 'Vercel'],
    liveUrl: 'https://net-gallery-hb.vercel.app/',
    socialLinks: [
      { label: 'Instagram Profile', url: 'https://www.instagram.com/netgalleryhb/' },
    ],
    highlights: [
      'Co-Founder of Net Gallery HB Common Service Center (CSC) in Ganderbal, J&K',
      'Citizen access to e-governance, education, finance, and digital services',
      'Professional printing, documentation, photography, and customized products',
    ],
    accentColor: '#0EA5E9',
    image: '/images/projects/netgalleryhb.png',
    imageAlt: 'NetGallery HB official web portal for CSC digital and printing services',
  },
  {
    id: 'chroma-studio',
    number: '04',
    title: 'Chroma Studio',
    subtitle: 'Color Exploration & Visual Design Studio',
    categoryLabel: 'Design Tools / Web Application',
    description:
      'Web-based color palette, gradient, and visual design utility studio for creators and frontend developers.',
    longDescription:
      'Chroma Studio is a web-based color palette, gradient, and visual design utility studio built for creators and frontend developers. It runs 100% client-side with HEX, RGB, and CMYK conversion, palette generation, gradient creation, image color extraction, WCAG contrast checking, and offline PWA capabilities.',
    problem:
      'Designers and frontend developers frequently switch between separate tabs for color conversion, WCAG contrast checks, palette generation, and gradient creation.',
    solution:
      'Built an all-in-one client-side color workspace supporting HEX, RGB, and CMYK exploration, palette & gradient generation, shades/tints, image pixel sampling, and accessibility contrast checking.',
    challenges:
      'Ensuring accurate color-space conversions and real-time Canvas-based image color extraction without external API dependencies.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Product',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    techStack: ['Design Tool', 'Color Utility', 'Frontend', 'Web App'],
    liveUrl: 'https://chroma-studio.surge.sh/',
    extraUrls: [
      { label: 'Cloudflare Pages Mirror', url: 'https://chroma-studio-75d.pages.dev/' },
    ],
    highlights: [
      'Color palette, gradient & HEX/RGB/CMYK conversion studio',
      'Image color extraction & WCAG contrast accessibility checker',
      'Offline-friendly PWA built for creators and frontend developers',
    ],
    accentColor: '#A855F7',
    image: '/images/projects/chroma-studio.png',
    imageAlt: 'Chroma Studio live web interface for color palettes, gradients, and design utilities',
  },
  {
    id: 'text-to-audio-converter',
    number: '05',
    title: 'VoiceCraftX',
    subtitle: 'Voice & Audio Synthesis Web Utility',
    categoryLabel: 'Audio Utilities / Web Application',
    description:
      'Browser-based voice and audio synthesis/processing web utility for text-to-speech and audio workflows.',
    longDescription:
      'VoiceCraftX is an accessible, zero-account browser text-to-speech and audio synthesis studio powered by Web Audio and the Web Speech API. Users can write or import .txt scripts, customize speed and pitch, follow live word highlighting in Reading Mode, manage a Voice Library, run a Batch Queue, and export WAV, MP3, or WebM files locally.',
    problem:
      'Converting written text or scripts into downloadable audio files often requires paid cloud TTS subscriptions or uploading private text to third-party servers.',
    solution:
      'Engineered a 100% client-side text-to-speech studio with Web Speech API playback, prosody controls, batch queuing, accessibility features, and local WAV/MP3/WebM export.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Product',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    techStack: ['Web Audio', 'Speech Tech', 'Utility', 'Web App'],
    liveUrl: 'https://voicecraftx.surge.sh/',
    githubUrl: 'https://github.com/officialhazim42/Text-to-Audio-Converter',
    highlights: [
      '100% client-side text-to-speech with speed, pitch & live word highlighting',
      'Voice Library, Batch Queue (.txt import), and Reading Mode',
      'Direct browser export to WAV, MP3, and WebM formats',
    ],
    accentColor: '#C084FC',
    image: '/images/projects/text-to-audio-cover.png',
    imageAlt: 'VoiceCraftX live web application for client-side text-to-speech and audio workflows',
  },
  {
    id: 'lifetools',
    number: '06',
    title: 'LifeTools',
    subtitle: 'All-in-One Everyday Productivity Utility Suite',
    categoryLabel: 'Productivity / Digital Tools',
    description:
      'All-in-one collection of everyday productivity, calculation, and daily-use web utilities in a clean interface.',
    longDescription:
      'LifeTools curates hundreds of client-side everyday productivity, calculation, and daily-use web utilities across 20 categories into one clean, offline-reliable platform with zero server tracking.',
    problem:
      'Simple everyday digital tasks are scattered across dozens of ad-heavy, slow single-purpose websites.',
    solution:
      'Architected a modular, offline-capable React + TypeScript utility platform delivering everyday calculations, conversions, and productivity workflows in a clean interface.',
    challenges:
      'Organizing a comprehensive multi-category catalog with fast client-side search, clean navigation, and reliable automated testing.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Product',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    techStack: ['Productivity', 'Utilities', 'Web App'],
    liveUrl: 'https://lifetools.surge.sh/',
    highlights: [
      'Comprehensive everyday productivity & calculation utilities across 20 categories',
      'Offline reliability and privacy-first local execution',
      'Clean, fast responsive interface across desktop and mobile',
    ],
    accentColor: '#F59E0B',
    image: '/images/projects/lifetools.png',
    imageAlt: 'LifeTools live web interface showcasing everyday productivity utilities',
  },
  {
    id: 'bharat',
    number: '07',
    title: 'BHARAT',
    subtitle: "India's Flag & Heritage Digital Encyclopedia",
    categoryLabel: 'Culture & Heritage / Web Application',
    description:
      "Interactive web platform showcasing India's heritage, culture, civic information, and digital identity.",
    longDescription:
      "BHARAT is an interactive web platform and digital heritage encyclopedia showcasing India's national flag history, symbolism, Flag Code civic information, national symbols, and cultural identity.",
    problem:
      'Authentic civic history, official Flag Code specifications, and cultural heritage references are often dispersed across static PDFs and fragmented pages.',
    solution:
      'Built an interactive digital heritage museum and educational web platform featuring structured chapters, official flag proportions, national symbols, and audio-visual cultural exploration.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Product',
    filterCategories: ['Web Applications'],
    techStack: ['Web App', 'Culture & Heritage', 'Vercel'],
    liveUrl: 'https://thebharat.vercel.app/',
    highlights: [
      'Interactive digital heritage museum & Indian Flag encyclopedia',
      'Covers Flag Code, national symbols, and cultural history',
      'Deployed on Vercel with fast responsive navigation',
    ],
    accentColor: '#F97316',
    image: '/images/projects/bharat.png',
    imageAlt: "BHARAT live web platform showcasing India's heritage and national flag encyclopedia",
  },
  {
    id: 'flagverse',
    number: '08',
    title: 'FLAGVERSE',
    subtitle: 'World Flags Explorer & Historical Encyclopedia',
    categoryLabel: 'Education / Interactive Web App',
    description:
      'Interactive world flags explorer and educational reference app for discovering countries and national symbols.',
    longDescription:
      'FLAGVERSE is a global interactive flags encyclopedia and educational reference platform built for exploring the symbols, stories, historical evolution, and regional timelines of flags across countries and civilizations.',
    problem:
      'Standard flag reference sites only list static images without historical evolution, regional context, or fast keyboard-driven discovery.',
    solution:
      'Created an interactive educational explorer with instant search, historical flag timelines, continent filters, and structured country/symbol entries.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Product',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    techStack: ['Education', 'Interactive', 'Web App'],
    liveUrl: 'https://flagverse.surge.sh/',
    highlights: [
      'Interactive world flags explorer with instant search',
      'Historical evolution, timeline records & regional coverage',
      'Clean educational reference experience deployed on Surge',
    ],
    accentColor: '#EAB308',
    image: '/images/projects/flagverse.png',
    imageAlt: 'FLAGVERSE interactive world flags explorer and encyclopedia web interface',
  },
  {
    id: 'iconora',
    number: '09',
    title: 'ICONORA',
    subtitle: 'Open-Source Icon Discovery & Asset Studio',
    categoryLabel: 'UI/UX / Developer Tool',
    description:
      'Clean icon library and asset browser for finding, customizing, and exporting UI icons for web projects.',
    longDescription:
      'ICONORA is a clean icon discovery engine and asset browser unifying open-source collections (Lucide, Tabler, Heroicons, Phosphor, Material Symbols, Simple Icons, and more) so developers and designers can search, customize, and export crisp SVG and PNG icons in seconds.',
    problem:
      'Developers frequently jump across separate icon websites to compare styles, customize stroke/color, and export consistent SVG or PNG assets.',
    solution:
      'Built a fast cross-collection icon browser with keyboard shortcuts, live customization controls, saved favorites, and one-click SVG/PNG export.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Product',
    filterCategories: ['Web Applications', 'Productivity Tools'],
    techStack: ['UI/UX', 'Icons', 'Developer Tool', 'Web App'],
    liveUrl: 'https://iconora.surge.sh/',
    highlights: [
      'Cross-collection search across 21+ open-source icon sets',
      'Live customization with instant crisp SVG & PNG export',
      'Installable studio experience for UI/UX and web workflows',
    ],
    accentColor: '#2563EB',
    image: '/images/projects/iconora.png',
    imageAlt: 'ICONORA clean icon discovery engine and SVG/PNG asset browser web interface',
  },
  {
    id: 'cyberguard-yuva',
    number: '10',
    title: 'CyberGuard YUVA',
    subtitle: 'Youth Cyber Defense & Digital Safety PWA',
    categoryLabel: 'Cybersecurity / Community Initiative',
    description:
      'Youth-focused cybersecurity awareness and digital safety Progressive Web App featuring device security guides, safe browsing practices, and community cyber defense initiatives.',
    longDescription:
      'Co-Founded as a youth-led cybersecurity awareness initiative, CyberGuard YUVA provides an accessible Progressive Web App with practical device security guides, safe browsing practices, scam awareness, and community cyber defense initiatives.',
    problem:
      'Rapid smartphone and internet adoption among youth has outpaced practical awareness of digital safety, phishing, device security, and online hygiene.',
    solution:
      'Built a youth-focused cybersecurity PWA and community initiative centered on device security guides, safe browsing habits, and cyber defense education.',
    statusGroup: 'Community Initiatives',
    statusBadge: 'Co-Founder • PWA',
    filterCategories: ['Web Applications', 'Cybersecurity'],
    role: 'Co-Founder',
    tagline: 'Secure. Educate. Empower.',
    techStack: ['Cybersecurity', 'PWA', 'Youth Initiative', 'React'],
    liveUrl: 'https://cyberguard-yuva.vercel.app/',
    socialLinks: [
      { label: 'Instagram', url: 'https://www.instagram.com/cyberguardyuva/' },
      { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61593121156702' },
      { label: 'X (Twitter)', url: 'https://x.com/cyberguard_yuva' },
    ],
    highlights: [
      'Youth cybersecurity awareness & digital safety Progressive Web App',
      'Device security guides, safe browsing practices & cyber defense initiatives',
      'Active community presence across web, Instagram, Facebook & X',
    ],
    accentColor: '#10B981',
    image: '/images/projects/cyberguard-yuva.png',
    imageAlt: 'CyberGuard YUVA youth cybersecurity and digital safety PWA website',
  },
  {
    id: 'kesar-traders-unit',
    number: '11',
    title: 'Kesar Traders Unit',
    subtitle: 'Business Storefront & Kashmiri Specialty Catalog',
    categoryLabel: 'Business Web / E-Commerce',
    description:
      'Business storefront and digital catalog website for Kesar Traders Unit, showcasing products, unit operations, and customer inquiries.',
    longDescription:
      'Kesar Traders Unit is a responsive business storefront and digital product catalog built for an authentic Kashmiri Saffron and dry-fruits specialty business at NH44 Main Crossing, Lethipora, Jammu & Kashmir—featuring curated product showcases, unit highlights, Google reviews integration, and direct call/WhatsApp customer inquiry workflows.',
    problem:
      'Local specialty retail and heritage trade businesses often lack a refined digital storefront where customers can browse authentic products, verify store credibility, and initiate inquiries easily.',
    solution:
      'Designed and built a rich, fast storefront with categorized specialty products, store location/directions, verified review highlights, and instant WhatsApp/call inquiry flows.',
    statusGroup: 'Live Products',
    statusBadge: 'Live Storefront',
    filterCategories: ['Web Applications'],
    techStack: ['Business Web', 'E-Commerce', 'Next.js/React', 'Vercel'],
    liveUrl: 'https://kesar-traders-unit.vercel.app/',
    highlights: [
      'Digital catalog showcasing authentic Kashmiri Saffron, Mamra almonds & dry fruits',
      'Storefront trust signals, customer reviews & Lethipora NH44 directions',
      'Direct WhatsApp & phone customer inquiry integration',
    ],
    accentColor: '#D97706',
    image: '/images/projects/kesar-traders.png',
    imageAlt: 'Kesar Traders Unit live business storefront and Kashmiri specialty catalog',
  },
  {
    id: 'termux-command-listbook',
    number: '12',
    title: 'Termux Command Listbook',
    subtitle: 'Curated Android Terminal & Linux Handbook',
    categoryLabel: 'CLI / Open-Source Documentation',
    description:
      'Comprehensive reference guide and curated command handbook for Android terminal workflows, Linux packages, and automation in Termux.',
    longDescription:
      'The Ultimate Termux Command Guide (Termux-Command-Listbook) is a structured, multi-chapter open-source handbook on GitHub covering native Termux commands, Linux package management, shell automation, and Termux:API utilities for Android terminal workflows.',
    problem:
      'Beginners and mobile power users working in Termux often struggle to find a clean, chapter-organized reference covering both Linux essentials and Android-specific Termux utilities.',
    solution:
      'Authored a curated multi-chapter Markdown command handbook organized by workflow for quick reference and open-source community contribution on GitHub.',
    statusGroup: 'Experiments',
    statusBadge: 'Open Source',
    filterCategories: ['Android Applications', 'Productivity Tools'],
    techStack: ['CLI', 'Linux', 'Termux', 'Open Source', 'Documentation'],
    githubUrl: 'https://github.com/officialhazim42/Termux-Command-Listbook',
    highlights: [
      'Multi-chapter reference handbook for Android terminal & Termux workflows',
      'Covers Linux packages, Termux:API utilities & shell automation',
      'Open-source documentation repository on GitHub',
    ],
    accentColor: '#22C55E',
    image: '/images/projects/termux-listbook.png',
    imageAlt: 'Termux Command Listbook GitHub repository showing chapter-by-chapter terminal guide',
  },
  {
    id: 'video-downloader',
    number: '13',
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
    number: '14',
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
    number: '15',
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
    number: '16',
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
    number: '17',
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
    number: '18',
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
      'Built live platforms including PDFHub, Chroma Studio, LifeTools & ImageHub',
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
      'Built and launched PDFHub—a comprehensive browser-based PDF utility PWA for document conversion, compression, OCR, signing, and organization.',
    category: 'Live Product',
    iconName: 'file-text',
  },
  {
    id: 'lifetools-impact',
    title: 'Everyday Web Utility Ecosystem',
    description:
      'Engineered LifeTools, ImageHub, Chroma Studio, VoiceCraftX, FLAGVERSE, ICONORA, and BHARAT for creators, students, and everyday workflows.',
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
    description: '13 free in-browser image tools with zero server uploads & offline PWA.',
    html_url: 'https://github.com/officialhazim42/imagehub',
    homepage: 'https://imagehub.smartstores.in/',
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 5,
    name: 'Text-to-Audio-Converter',
    description: 'VoiceCraftX browser-based text-to-speech studio and WAV/MP3/WebM exporter.',
    html_url: 'https://github.com/officialhazim42/Text-to-Audio-Converter',
    homepage: 'https://voicecraftx.surge.sh/',
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-12-03T00:00:00Z',
  },
  {
    id: 6,
    name: 'Termux-Command-Listbook',
    description: 'Curated command handbook for Android terminal workflows and Linux packages in Termux.',
    html_url: 'https://github.com/officialhazim42/Termux-Command-Listbook',
    homepage: null,
    language: 'Markdown',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
];
