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
  seoKeywords: string;
  featuredImage: string;
  featuredImageAlt: string;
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
    id: 'wp-ai-geo-speculative-loading-2027',
    slug: 'wordpress-6-9-ai-search-geo-speculative-loading-uk-guide',
    title: 'WordPress 6.9, AI Search (GEO) & Speculative Loading: What UK Websites Need in 2027',
    seoTitle: 'WordPress AI, Speculative Loading & GEO SEO | Amit Nanda',
    seoDescription:
      'Discover WordPress 6.9 Speculative Loading, INP speed tuning, and Generative Engine Optimization (GEO) to rank UK websites higher on Google & AI search.',
    seoKeywords:
      'WordPress 6.9, WordPress AI Integration, Generative Engine Optimization GEO, Answer Engine Optimization AEO, WordPress Speculative Loading, Core Web Vitals INP Optimization, WordPress Developer London, WordPress Developer UK, WooCommerce HPOS Speed, Google AI Overviews SEO, Schema Markup WordPress, Technical SEO UK 2027',
    featuredImage: '/blog/cover-wp-ai-geo-2027.svg',
    featuredImageAlt:
      'WordPress 6.9 AI search GEO optimization, speculative loading speed gauge, and modern block architecture illustration by Amit Nanda',
    category: 'WordPress Trends',
    date: 'Dec 29, 2026',
    publishedAt: '2026-12-29',
    readTime: '7 min read',
    featured: true,
    excerpt:
      'How native WordPress Speculative Loading, AI connectors, INP performance budgets, and Generative Engine Optimization (GEO) are transforming rankings and conversions for UK websites.',
    tags: [
      'WordPress 6.9',
      'AI Search GEO',
      'Speculative Loading',
      'Core Web Vitals INP',
      'UK SEO',
    ],
    sections: [
      {
        heading: '1. WordPress Core Shift: Speculative Loading, Command Palette & Collaboration',
        body: [
          'Modern WordPress has moved far beyond static brochure sites. Core releases across 6.8 and 6.9 introduced native Speculative Loading (prefetching and prerendering likely next links right in the browser), stronger bcrypt authentication security, the universal Command Palette, Abilities API, and Google Docs-style block Notes for editorial teams.',
          'For UK businesses and agencies running high-intent service or WooCommerce sites, Speculative Loading alone turns page-to-page navigation into an almost instant experience—reducing perceived wait time on mobile 4G/5G networks without requiring risky third-party scripts.',
        ],
      },
      {
        heading: '2. Generative Engine Optimization (GEO) & AEO for Google AI Overviews',
        body: [
          'Search behaviour heading into 2027 is split between traditional Google UK search results and AI-powered answers (Google AI Overviews, ChatGPT Search, and Perplexity). Ranking today requires Generative Engine Optimization (GEO) alongside clean Technical SEO.',
          'AI answer engines favour websites that pair clear, answer-first H2/H3 structures with rich, valid JSON-LD structured data (ProfessionalService, Organization, BlogPosting, Product, and FAQPage), verifiable author credentials, and clean en-GB hreflang geo-signals.',
        ],
      },
      {
        heading: '3. Winning Strict INP Budgets & WooCommerce HPOS Scalability',
        body: [
          'Interaction to Next Paint (INP) remains Google’s toughest Core Web Vitals metric. Bloated multipurpose themes packed with unused sliders and heavy jQuery listeners stall main-thread execution on mid-range mobile devices.',
          'On client builds for London and UK brands, pairing lean custom Gutenberg/ACF Pro blocks with WooCommerce High-Performance Order Storage (HPOS), block-based checkouts, conditional asset loading, and Redis object caching keeps INP under 100ms while raising checkout conversion rates.',
        ],
      },
      {
        heading: '4. Practical 2027 Action Checklist for UK WordPress Sites',
        body: [
          'Audit unused plugins and JavaScript payloads per template, switch legacy shortcodes to clean Gutenberg or ACF blocks, verify descriptive alt attributes and WebP/AVIF hero preloading, and validate every landing page’s JSON-LD schema.',
          'Finally, structure service and blog pages with concise takeaways, transparent metrics, and regional GBP/GMT-BST context so both human UK buyers and AI search engines trust and cite your brand first.',
        ],
      },
    ],
    takeaway:
      'Winning UK search visibility in 2027 combines lean WordPress 6.9+ architecture, instant Speculative Loading + sub-100ms INP, and schema-backed GEO ready for both Google and AI search.',
  },
  {
    id: 'wp-block-themes-fse',
    slug: 'wordpress-block-themes-full-site-editing-trends',
    title: 'WordPress Block Themes & Full Site Editing: Why Modern Sites Are Ditching Bloat',
    seoTitle: 'WordPress Block Themes & Full Site Editing | Amit Nanda',
    seoDescription:
      'Learn how WordPress Full Site Editing, Gutenberg block themes, and theme.json deliver faster Core Web Vitals and cleaner SEO than heavy legacy builders.',
    seoKeywords:
      'WordPress Block Themes, Full Site Editing FSE, Gutenberg Custom Blocks, theme.json Design System, Fast WordPress Theme UK, Core Web Vitals WordPress',
    featuredImage: '/blog/cover-fse-blocks.svg',
    featuredImageAlt:
      'WordPress Full Site Editing Gutenberg block themes and theme.json clean layout diagram',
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
    seoKeywords:
      'WordPress Speed Optimization, Core Web Vitals Elementor, Improve LCP INP CLS WordPress, ACF Pro Performance Tuning, Fast WordPress Developer UK',
    featuredImage: '/blog/cover-cwv-speed.svg',
    featuredImageAlt:
      'WordPress Core Web Vitals 95 plus PageSpeed optimization dashboard for Elementor and ACF Pro sites',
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
    seoKeywords:
      'ACF Pro Developer, WordPress Custom Post Types, Modular PHP WordPress Templates, Enterprise WordPress CMS Architecture, Hire ACF Pro Expert UK',
    featuredImage: '/blog/cover-acf-architecture.svg',
    featuredImageAlt:
      'ACF Pro field groups, Custom Post Types, and modular PHP WordPress template architecture illustration',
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
    seoKeywords:
      'WordPress Technical SEO Checklist, WooCommerce Pre-Launch SEO, WordPress JSON-LD Schema, Canonical URLs XML Sitemap Robots.txt, SEO Website Developer London',
    featuredImage: '/blog/cover-technical-seo.svg',
    featuredImageAlt:
      'Pre-launch Technical SEO checklist showing JSON-LD schema, canonicals, XML sitemap, and WordPress indexing rules',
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
