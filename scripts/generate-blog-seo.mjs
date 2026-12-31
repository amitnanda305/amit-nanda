import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const blogSource = fs.readFileSync(path.resolve('src/data/blogData.ts'), 'utf8');

const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
const { render } = await import(ssrEntryUrl);

const distAssets = fs.readdirSync(path.join(distDir, 'assets'));
const logoAsset = distAssets.find((f) => /^logo-.*\.(png|webp|svg)$/.test(f));
const profileAsset = distAssets.find((f) => /^profile-cutout-.*\.(png|webp)$/.test(f));
const ssrAssets = {
  logoUrl: logoAsset ? `/assets/${logoAsset}` : '/favicon.png',
  profileUrl: profileAsset ? `/assets/${profileAsset}` : '/og-cover.png',
};

// 1. Pre-render the homepage HTML directly into dist/index.html for SEO tools & crawlers
const homeAppHtml = render('/', ssrAssets);
const preRenderedHomeHtml = baseHtml.replace(
  '<div id="root"></div>',
  () => `<div id="root">${homeAppHtml}</div>`
);
fs.writeFileSync(path.join(distDir, 'index.html'), preRenderedHomeHtml);
console.log('Pre-rendered SSR homepage: dist/index.html');

// 2. Extract article SEO fields directly from blogData.ts
const slugMatches = [...blogSource.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
const titleMatches = [...blogSource.matchAll(/seoTitle:\s*'([^']+)'/g)].map((m) => m[1]);
const headlineMatches = [...blogSource.matchAll(/^\s*title:\s*'([^']+)'/gm)].map((m) => m[1]);
const descMatches = [...blogSource.matchAll(/seoDescription:\s*\n?\s*'([^']+)'/g)].map((m) => m[1]);
const keywordMatches = [...blogSource.matchAll(/seoKeywords:\s*\n?\s*'([^']+)'/g)].map((m) => m[1]);
const imgMatches = [...blogSource.matchAll(/featuredImage:\s*'([^']+)'/g)].map((m) => m[1]);
const imgAltMatches = [...blogSource.matchAll(/featuredImageAlt:\s*\n?\s*'([^']+)'/g)].map(
  (m) => m[1]
);
const categoryMatches = [...blogSource.matchAll(/category:\s*'([^']+)'/g)].map((m) => m[1]);
const dateMatches = [...blogSource.matchAll(/publishedAt:\s*'([^']+)'/g)].map((m) => m[1]);

slugMatches.forEach((slug, i) => {
  const title = titleMatches[i] ?? 'Amit Nanda | WordPress Blog';
  const headline = headlineMatches[i] ?? title;
  const desc = descMatches[i] ?? '';
  const keywords = keywordMatches[i] ?? '';
  const img = `https://amit-nanda.vercel.app${imgMatches[i] ?? '/favicon.png'}`;
  const imgAlt = imgAltMatches[i] ?? headline;
  const category = categoryMatches[i] ?? 'WordPress';
  const date = dateMatches[i] ?? '2026-12-29';
  const routePath = `/blog/${slug}`;
  const url = `https://amit-nanda.vercel.app${routePath}`;

  const postAppHtml = render(routePath, ssrAssets);

  const schema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline,
    description: desc,
    keywords,
    articleSection: category,
    inLanguage: 'en-GB',
    image: img,
    datePublished: date,
    dateModified: date,
    mainEntityOfPage: url,
    author: { '@type': 'Person', name: 'Amit Nanda', url: 'https://amit-nanda.vercel.app/' },
    publisher: { '@type': 'Person', name: 'Amit Nanda', url: 'https://amit-nanda.vercel.app/' },
  });

  const html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      () => `<meta name="description" content="${desc}" />`
    )
    .replace(
      /<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/>/,
      () => `<meta name="keywords" content="${keywords}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      () => `<link rel="canonical" href="${url}" />`
    )
    .replace(
      /<link rel="alternate" hreflang="en-GB" href="[^"]*"\s*\/>/,
      () => `<link rel="alternate" hreflang="en-GB" href="${url}" />`
    )
    .replace(
      /<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/>/,
      () => `<link rel="alternate" hreflang="x-default" href="${url}" />`
    )
    .replace(
      /<meta property="og:type" content="[^"]*"\s*\/>/,
      () => '<meta property="og:type" content="article" />'
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      () => `<meta property="og:url" content="${url}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
      () => `<meta property="og:title" content="${title}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      () => `<meta property="og:description" content="${desc}" />`
    )
    .replace(
      /<meta property="og:image" content="[^"]*"\s*\/>/,
      () => `<meta property="og:image" content="${img}" />`
    )
    .replace(
      /<meta\s+property="og:image:alt"\s+content="[\s\S]*?"\s*\/>/,
      () => `<meta property="og:image:alt" content="${imgAlt}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
      () => `<meta name="twitter:title" content="${title}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
      () => `<meta name="twitter:description" content="${desc}" />`
    )
    .replace(
      /<meta name="twitter:image" content="[^"]*"\s*\/>/,
      () => `<meta name="twitter:image" content="${img}" />`
    )
    .replace(
      /<meta\s+name="twitter:image:alt"\s+content="[\s\S]*?"\s*\/>/,
      () => `<meta name="twitter:image:alt" content="${imgAlt}" />`
    )
    .replace(
      '</head>',
      () => `  <script type="application/ld+json">${schema}</script>\n  </head>`
    )
    .replace(
      '<div id="root"></div>',
      () => `<div id="root">${postAppHtml}</div>`
    );

  const outDir = path.join(distDir, 'blog', slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  console.log(`Generated SSR SEO page: dist/blog/${slug}/index.html`);
});

// Clean up temporary SSR bundle directory
fs.rmSync(ssrDir, { recursive: true, force: true });
