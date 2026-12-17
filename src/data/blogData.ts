export type BlogCategory =
  | 'WordPress Trends'
  | 'Performance & SEO'
  | 'ACF & Architecture'
  | 'Technical SEO';

export interface BlogSection {
  heading: string;
  body: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  featuredImage: string;
  category: BlogCategory;
  date: string;
  publishedAt: string;
  readTime: string;
  featured?: boolean;
  excerpt: string;
  tags: string[];
  sections: BlogSection[];
  takeaway: string;
}

/**
 * Add new trending WordPress & SEO articles to this array anytime.
 * Each entry automatically gets its own /blog/<slug> single page, featured image, and BlogPosting SEO schema.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'wp-block-themes-fse',
    slug: 'wordpress-block-themes-full-site-editing-trends',
    title: 'WordPress Block Themes & Full Site Editing: Why Modern Sites Are Ditching Bloat',
    seoTitle: 'WordPress Block Themes & Full Site Editing | Amit Nanda',
    seoDescription:
      'Learn how WordPress Full Site Editing, Gutenberg block themes, and theme.json deliver faster Core Web Vitals and cleaner SEO than heavy legacy builders.',
    featuredImage: '/blog/cover-fse-blocks.svg',
    category: 'WordPress Trends',
    date: 'Dec 15, 2026',
    publishedAt: '2026-12-15',
    readTime: '5 min read',
    featured: true,
    excerpt:
      'How native Gutenberg block themes, theme.json design tokens, and lightweight custom blocks deliver faster Core Web Vitals than bloated legacy page builders.',
    tags: ['WordPress', 'Gutenberg', 'FSE', 'Core Web Vitals'],
    sections: [
      {
        heading: 'The Shift Toward Native WordPress Block Architecture',
        body: [
          'Across 35+ client builds, one trend stands out: businesses no longer want slow multipurpose themes loaded with 40 unused scripts. Modern WordPress Full Site Editing (FSE) and theme.json let developers ship clean design systems directly inside the native editor.',
          'Instead of overriding heavy third-party CSS frameworks, theme.json defines typography scales, spacing presets, and brand color tokens once—keeping front-end CSS lean and completely predictable.',
        ],
      },
      {
        heading: 'Faster LCP Without Sacrificing Editorial Control',
        body: [
          'By pairing semantic Gutenberg blocks with locked pattern libraries and custom ACF blocks, marketing teams can launch landing pages in minutes while keeping DOM depth shallow and Largest Contentful Paint (LCP) consistently under 2.0 seconds.',
          'Each block only loads the CSS and JavaScript it actually uses on that page, eliminating render-blocking bloat across mobile networks.',
        ],
      },
      {
        heading: 'When to Combine Elementor/Divi vs. Custom Block Themes',
        body: [
          'Elementor and Divi remain great for rapid campaign teams that prefer visual drag-and-drop control, while custom ACF + Gutenberg block themes win on long-term maintainability, WooCommerce speed, and Google ranking stability.',
        ],
      },
    ],
    takeaway:
      'Clean semantic blocks + theme.json tokens = faster websites, easier client editing, and stronger organic rankings.',
  },
  {
    id: 'core-web-vitals-elementor-acf',
    slug: 'hitting-95-plus-core-web-vitals-wordpress-elementor',
    title: 'How to Score 95+ Core Web Vitals on Elementor & ACF WordPress Websites',
    seoTitle: 'Score 95+ Core Web Vitals on WordPress | Amit Nanda',
    seoDescription:
      'Step-by-step WordPress speed optimization guide to hit 95+ Core Web Vitals on Elementor and ACF Pro websites by trimming DOM nodes and tuning LCP/INP.',
    featuredImage: '/blog/cover-cwv-speed.svg',
    category: 'Performance & SEO',
    date: 'Dec 10, 2026',
    publishedAt: '2026-12-10',
    readTime: '6 min read',
    excerpt:
      'Practical production optimization playbook—eliminating render-blocking CSS, optimizing hero images, trimming DOM nodes, and tuning database queries.',
    tags: ['Core Web Vitals', 'Elementor', 'Page Speed', 'WordPress'],
    sections: [
      {
        heading: '1. Audit DOM Depth & Flexbox Containers First',
        body: [
          'Nested legacy sections and columns inflate DOM size beyond 1,500 nodes. Switching to Flexbox and CSS Grid containers immediately cuts markup weight and improves Interaction to Next Paint (INP).',
          'Keep card wrappers minimal and avoid wrapping simple headings or buttons inside redundant inner containers.',
        ],
      },
      {
        heading: '2. Preload Hero Media & Serve Modern WebP/AVIF',
        body: [
          'Never lazy-load above-the-fold hero banners. Serve properly sized WebP or AVIF assets, add explicit width and height attributes to prevent Cumulative Layout Shift (CLS), and self-host fonts cleanly with font-display: swap.',
        ],
      },
      {
        heading: '3. Conditional Script Loading & Object Caching',
        body: [
          'Dequeue unused plugin assets per template, defer non-critical JavaScript, and combine page caching with clean ACF query patterns for near-instant Time to First Byte (TTFB).',
        ],
      },
    ],
    takeaway:
      'Page-builder sites can still achieve 95+ mobile PageSpeed scores when DOM structure, hero preloading, and script loading are engineered carefully.',
  },
  {
    id: 'acf-pro-scalable-architecture',
    slug: 'acf-pro-custom-post-types-scalable-wordpress',
    title: 'ACF Pro & Custom Post Types: Architecting Client-Proof WordPress Sites',
    seoTitle: 'ACF Pro & Custom Post Types Architecture | Amit Nanda',
    seoDescription:
      'How to structure scalable WordPress sites with ACF Pro, Custom Post Types, and modular PHP templates so clients update content safely without breaking UI.',
    featuredImage: '/blog/cover-acf-architecture.svg',
    category: 'ACF & Architecture',
    date: 'Nov 28, 2026',
    publishedAt: '2026-11-28',
    readTime: '7 min read',
    excerpt:
      'Why separating content structure from presentation with ACF Pro, CPTs, and clean PHP templates prevents clients from breaking layouts during updates.',
    tags: ['ACF Pro', 'PHP', 'Custom Post Types', 'WordPress'],
    sections: [
      {
        heading: 'Why Hardcoded Page Content Fails Growing Teams',
        body: [
          'When case studies, B2B catalogs, or service directories are pasted into raw visual editors, changing a single card layout requires editing 40 pages manually. Custom Post Types solve this permanently.',
        ],
      },
      {
        heading: 'Designing Flexible Field Groups Without Bloat',
        body: [
          'Structured ACF Pro field groups with clear labels, validation rules, and repeater/flexible content blocks empower non-technical teams to publish consistently without breaking spacing or typography.',
        ],
      },
      {
        heading: 'Clean PHP Template Partials & Escaping',
        body: [
          'Using modular get_template_part() partials, strict output escaping (esc_html, esc_url), and lightweight Tailwind/CSS rules keeps WordPress codebases secure and easy for any engineer to scale.',
        ],
      },
    ],
    takeaway:
      'Treating WordPress as a structured CMS with ACF Pro & CPTs cuts maintenance time in half and keeps every page visually consistent.',
  },
  {
    id: 'technical-seo-checklist-wordpress',
    slug: 'technical-seo-checklist-launching-wordpress-woocommerce',
    title: 'Pre-Launch Technical SEO Checklist for WordPress & WooCommerce Sites',
    seoTitle: 'WordPress Pre-Launch Technical SEO Guide | Amit Nanda',
    seoDescription:
      'Complete WordPress & WooCommerce pre-launch SEO checklist: 50-60 char titles, meta descriptions, JSON-LD schema, canonicals, sitemaps & clean robots rules.',
    featuredImage: '/blog/cover-technical-seo.svg',
    category: 'Technical SEO',
    date: 'Nov 18, 2026',
    publishedAt: '2026-11-18',
    readTime: '6 min read',
    excerpt:
      'Every essential step before taking a new business website live: title & meta length tuning, schema markup, canonicals, XML sitemaps, and index hygiene.',
    tags: ['Technical SEO', 'Schema', 'WooCommerce', 'WordPress'],
    sections: [
      {
        heading: 'Meta Titles, Descriptions & Single-H1 Hierarchy',
        body: [
          'Keep SEO titles between 50–60 characters and meta descriptions between 130–160 characters so search engines never truncate your message. Verify every landing page has exactly one H1 and logical H2/H3 subsections.',
        ],
      },
      {
        heading: 'JSON-LD Schema & Clean Canonical URLs',
        body: [
          'Implement Organization, Person, Service, BlogPosting, or Product schema via JSON-LD and confirm self-referencing canonical tags match your HTTPS live domain to avoid duplicate indexing.',
        ],
      },
      {
        heading: 'Robots.txt Hygiene & Post-Launch Indexing',
        body: [
          'Remember to uncheck "Discourage search engines" on launch day, block private endpoints in robots.txt, submit your XML sitemap in Search Console, and verify zero 404 or broken image links.',
        ],
      },
    ],
    takeaway:
      'Great design only drives business results when technical SEO foundations are verified before launch.',
  },
];
