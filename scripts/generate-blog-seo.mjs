import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const blogSource = fs.readFileSync(path.resolve('src/data/blogData.ts'), 'utf8');

// Extract article SEO fields directly from blogData.ts
const slugMatches = [...blogSource.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
const titleMatches = [...blogSource.matchAll(/seoTitle:\s*'([^']+)'/g)].map((m) => m[1]);
const descMatches = [...blogSource.matchAll(/seoDescription:\s*\n?\s*'([^']+)'/g)].map((m) => m[1]);
const imgMatches = [...blogSource.matchAll(/featuredImage:\s*'([^']+)'/g)].map((m) => m[1]);
const dateMatches = [...blogSource.matchAll(/publishedAt:\s*'([^']+)'/g)].map((m) => m[1]);

slugMatches.forEach((slug, i) => {
  const title = titleMatches[i] ?? 'Amit Nanda | WordPress Blog';
  const desc = descMatches[i] ?? '';
  const img = `https://amit-nanda.vercel.app${imgMatches[i] ?? '/favicon.png'}`;
  const date = dateMatches[i] ?? '2026-12-17';
  const url = `https://amit-nanda.vercel.app/blog/${slug}`;

  const schema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: desc,
    image: img,
    datePublished: date,
    dateModified: date,
    mainEntityOfPage: url,
    author: { '@type': 'Person', name: 'Amit Nanda', url: 'https://amit-nanda.vercel.app/' },
  });

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${desc}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${url}" />`
    )
    .replace(
      /<link rel="alternate" hreflang="en-GB" href="[^"]*"\s*\/>/,
      `<link rel="alternate" hreflang="en-GB" href="${url}" />`
    )
    .replace(
      /<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/>/,
      `<link rel="alternate" hreflang="x-default" href="${url}" />`
    )
    .replace(
      /<meta property="og:type" content="[^"]*"\s*\/>/,
      '<meta property="og:type" content="article" />'
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${url}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:title" content="${title}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${desc}" />`
    )
    .replace(
      '</head>',
      `  <meta property="og:image" content="${img}" />\n    <script type="application/ld+json">${schema}</script>\n  </head>`
    );

  const outDir = path.join(distDir, 'blog', slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  console.log(`Generated SEO page: dist/blog/${slug}/index.html`);
});
