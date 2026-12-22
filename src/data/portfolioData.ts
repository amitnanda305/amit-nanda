export type SkillCategory = 'WordPress & CMS' | 'Backend & Core' | 'Frontend & UI';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  level: number;
  summary: string;
  accent: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  duration?: string;
  location: string;
  current?: boolean;
  description: string;
  achievements: string[];
  stack: string[];
}

export type ProjectCategory =
  | 'SaaS & Tech'
  | 'Business & Services'
  | 'E-Commerce & B2B'
  | 'Healthcare & Care';

export type MockupVariant =
  | 'image'
  | 'care-advisory'
  | 'legal-portal'
  | 'social-saas';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  image?: string;
  highlights: string[];
  tags: string[];
  liveLink: string;
  mockup: MockupVariant;
}

export const PROFILE = {
  name: 'Amit Nanda',
  brand: 'amit.dev',
  roles: [
    'WordPress Website Developer',
    'Custom Theme & ACF Pro Specialist',
    'WooCommerce & Technical SEO Expert',
  ],
  tagline:
    'WordPress Website Developer serving London & UK businesses and digital agencies with 3+ years of experience and 35+ websites built — fast, mobile-first, SEO-ready WordPress & WooCommerce builds with GMT/BST hours.',
  location: 'Serving London & UK (GMT / BST)',
  email: 'amitnanda305@gmail.com',
  phone: '+91 7043385625',
  github: 'https://github.com/amitnanda305',
  linkedin: 'https://www.linkedin.com/in/amit-nanda-191a46262',
};

export const STATS = [
  { value: '35+', label: 'Projects Completed' },
  { value: '3+ Yrs', label: 'Actual Experience' },
  { value: '60%', label: 'ERP Bug Reduction' },
  { value: '100%', label: 'SEO & Mobile-First' },
];

export const CRAFT_PILLARS = [
  {
    title: 'Custom WordPress Website Creation',
    tag: 'CMS Architecture',
    description:
      'End-to-end custom WordPress websites, reusable ACF Pro flexible fields, and dynamic custom post types in Elementor, Divi, and Gutenberg.',
    tone: 'indigo',
  },
  {
    title: 'Figma-to-WordPress Conversion',
    tag: 'Pixel Fidelity',
    description:
      'Converting agency Figma designs into fast, responsive, accessibility-compliant WordPress websites ready to rank on search engines.',
    tone: 'violet',
  },
  {
    title: 'WooCommerce & B2B Stores',
    tag: 'E-Commerce',
    description:
      'Custom product catalogs, streamlined checkout flows, wholesale inquiry portals, and conversion-focused business storefronts.',
    tone: 'cyan',
  },
  {
    title: 'Technical SEO & Core Web Vitals',
    tag: 'Speed & Ranking',
    description:
      'Semantic HTML5 structure, schema markup, asset optimization, and clean WordPress code tuned for fast LCP and Google visibility.',
    tone: 'emerald',
  },
  {
    title: 'PHP & Laravel Web Backends',
    tag: 'Server-Side',
    description:
      'Custom WordPress hooks, plugins, API integrations, and Laravel business/ERP applications with clean maintainable architecture.',
    tone: 'indigo',
  },
  {
    title: 'Git Workflows & Production QA',
    tag: 'Reliability',
    description:
      'Structured Git version control, cross-browser QA, and zero-downtime production launches across global client accounts.',
    tone: 'violet',
  },
] as const;

export const SKILLS: SkillItem[] = [
  {
    name: 'WordPress',
    category: 'WordPress & CMS',
    level: 96,
    summary: 'Custom themes, ACF Pro, Elementor, Divi & Gutenberg',
    accent: 'from-sky-500 to-blue-600',
  },
  {
    name: 'Elementor, Divi & Gutenberg',
    category: 'WordPress & CMS',
    level: 95,
    summary: 'Figma-to-WordPress pixel builds & custom block templates',
    accent: 'from-indigo-500 to-violet-600',
  },
  {
    name: 'WooCommerce & ACF Pro',
    category: 'WordPress & CMS',
    level: 92,
    summary: 'Custom Post Types, dynamic layouts & e-commerce flows',
    accent: 'from-violet-500 to-fuchsia-600',
  },
  {
    name: 'PHP',
    category: 'Backend & Core',
    level: 90,
    summary: 'Custom WordPress plugins, hooks, CPTs & theme logic',
    accent: 'from-indigo-500 to-purple-600',
  },
  {
    name: 'Laravel',
    category: 'Backend & Core',
    level: 85,
    summary: 'MVC web apps, Blade templates & ERP systems',
    accent: 'from-rose-500 to-orange-500',
  },
  {
    name: 'Technical SEO & Speed',
    category: 'WordPress & CMS',
    level: 92,
    summary: 'Core Web Vitals, schema markup & semantic structure',
    accent: 'from-emerald-500 to-teal-600',
  },
  {
    name: 'JavaScript & jQuery',
    category: 'Frontend & UI',
    level: 88,
    summary: 'ES6+, interactive UI components & AJAX integrations',
    accent: 'from-amber-400 to-orange-500',
  },
  {
    name: 'HTML5 & CSS3',
    category: 'Frontend & UI',
    level: 95,
    summary: 'Semantic markup, Flexbox/Grid & responsive styling',
    accent: 'from-orange-500 to-pink-500',
  },
  {
    name: 'Tailwind CSS & Bootstrap',
    category: 'Frontend & UI',
    level: 90,
    summary: 'Mobile-first design systems & rapid responsive UI',
    accent: 'from-cyan-400 to-teal-500',
  },
  {
    name: 'Git & GitHub',
    category: 'Backend & Core',
    level: 86,
    summary: 'Version control, branching & collaborative deployments',
    accent: 'from-slate-600 to-slate-800',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'WordPress Developer',
    company: 'IIH Global',
    period: '8 Oct 2025 – Present',
    duration: 'Current • 14+ Months',
    location: 'Ahmedabad, India',
    current: true,
    description:
      'Building scalable custom WordPress platforms, dynamic CMS architectures, and SEO-friendly web solutions for global agency clients.',
    achievements: [
      'Architecting custom WordPress themes, dynamic ACF Pro workflows, and conversion-ready landing pages.',
      'Translating Figma UI systems into responsive, Core Web Vitals-optimized client websites.',
      'Maintaining clean, performant PHP, JavaScript, and CSS codebases across multiple live client accounts.',
    ],
    stack: ['WordPress', 'PHP', 'ACF Pro', 'Elementor', 'Gutenberg', 'Technical SEO'],
  },
  {
    role: 'WordPress & Web Developer',
    company: 'Equitysoft Technologies',
    period: '1 Oct 2024 – 23 Sep 2025',
    duration: '11 Months',
    location: 'Ahmedabad, India',
    description:
      'Engineered dynamic WordPress websites, custom page-builder modules, and responsive business portals over an 11-month tenure.',
    achievements: [
      'Delivered responsive, search-engine-friendly WordPress websites tailored to client brand systems and Figma specs.',
      'Built modular ACF templates and interactive UI features using Elementor, Gutenberg, and JavaScript.',
      'Improved page speed, semantic HTML structure, and mobile usability across production launches.',
    ],
    stack: ['WordPress', 'PHP', 'ACF', 'Elementor', 'Gutenberg', 'CSS3'],
  },
  {
    role: 'WordPress Developer',
    company: 'Cypherox Technologies Pvt. Ltd',
    period: 'Jun 2024 – Sep 2024',
    duration: '4 Months',
    location: 'On-site',
    description:
      'Led responsive client website delivery from Figma prototypes to production WordPress builds.',
    achievements: [
      'Delivered 20+ responsive, SEO-ready WordPress websites across diverse business industries.',
      'Converted complex Figma designs into pixel-accurate custom WordPress themes.',
      'Built dynamic ACF-powered templates using Elementor, Divi, and Gutenberg.',
      'Improved Core Web Vitals and page load performance through asset and DOM optimization.',
    ],
    stack: ['WordPress', 'ACF', 'Elementor', 'Divi', 'Gutenberg', 'CSS3'],
  },
  {
    role: 'Web Development Intern',
    company: 'CodSoft™ Pvt. Ltd',
    period: 'Oct 2023 – Nov 2023',
    duration: '2 Months',
    location: 'Remote',
    description:
      'Focused on crafting responsive, cross-browser front-end experiences and reusable UI modules.',
    achievements: [
      'Built modern responsive layouts and interactive elements with HTML5, CSS3, JavaScript, and Bootstrap.',
      'Implemented reusable UI components including modals, carousels, and navigation systems.',
      'Optimized front-end assets and markup structure to speed up page rendering and usability.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
  },
  {
    role: 'Laravel Developer Intern',
    company: 'Shami Innovation and Technologies',
    period: 'Jun 2023 – Sep 2023',
    duration: '4 Months',
    location: 'On-site',
    description:
      'Engineered server-side features and an internal ERP module using PHP, Laravel, and JavaScript.',
    achievements: [
      'Designed and implemented an online Laravel ERP web system to manage employee activities and workflows.',
      'Reduced recurring bug reports by 60% through cleaner validation and modular debugging.',
      'Collaborated via Git and GitHub workflows for structured version control.',
    ],
    stack: ['PHP', 'Laravel', 'JavaScript', 'Git'],
  },
];
