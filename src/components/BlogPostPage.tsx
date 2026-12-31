import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Share2,
} from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/blogData';

interface BlogPostPageProps {
  post: BlogPost;
  onBackHome: (scrollToSection?: string) => void;
}

const DEFAULT_SEO = {
  title: 'Amit Nanda | WordPress Developer London & UK Businesses',
  description:
    'Hire Amit Nanda, a WordPress Developer serving London & UK businesses with 3+ years experience & 35+ websites. Custom themes, ACF Pro, WooCommerce & SEO.',
  keywords:
    'WordPress Developer London, WordPress Developer UK, Freelance WordPress Developer UK, Hire WordPress Developer London, Custom WordPress Theme Developer UK, ACF Pro Developer UK, WooCommerce Developer London, Figma to WordPress UK, WordPress Agency Partner UK, White Label WordPress Developer UK, Elementor & Gutenberg Developer UK, WordPress Speed Optimisation UK, Technical SEO WordPress Developer, Amit Nanda',
  canonical: 'https://amit-nanda.vercel.app/',
};

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

const BlogPostPage: React.FC<BlogPostPageProps> = ({ post, onBackHome }) => {
  const [copied, setCopied] = useState(false);

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    const articleUrl = `https://amit-nanda.vercel.app/blog/${post.slug}`;
    const imageUrl = `https://amit-nanda.vercel.app${post.featuredImage}`;
    document.title = post.seoTitle;
    setMetaTag('name', 'description', post.seoDescription);
    setMetaTag('name', 'keywords', post.seoKeywords);
    setMetaTag('property', 'og:type', 'article');
    setMetaTag('property', 'og:title', post.seoTitle);
    setMetaTag('property', 'og:description', post.seoDescription);
    setMetaTag('property', 'og:url', articleUrl);
    setMetaTag('property', 'og:image', imageUrl);
    setMetaTag('property', 'og:image:alt', post.featuredImageAlt);
    setMetaTag('name', 'twitter:title', post.seoTitle);
    setMetaTag('name', 'twitter:description', post.seoDescription);
    setMetaTag('name', 'twitter:image', imageUrl);
    setMetaTag('name', 'twitter:image:alt', post.featuredImageAlt);

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = articleUrl;

    // Inject BlogPosting JSON-LD schema
    let schemaEl = document.getElementById('blog-post-schema');
    if (!schemaEl) {
      schemaEl = document.createElement('script');
      schemaEl.id = 'blog-post-schema';
      schemaEl.setAttribute('type', 'application/ld+json');
      document.head.appendChild(schemaEl);
    }
    schemaEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.seoDescription,
      keywords: post.seoKeywords,
      articleSection: post.category,
      inLanguage: 'en-GB',
      image: imageUrl,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      mainEntityOfPage: articleUrl,
      author: {
        '@type': 'Person',
        name: 'Amit Nanda',
        url: 'https://amit-nanda.vercel.app/',
      },
      publisher: {
        '@type': 'Person',
        name: 'Amit Nanda',
      },
    });

    return () => {
      document.title = DEFAULT_SEO.title;
      setMetaTag('name', 'description', DEFAULT_SEO.description);
      setMetaTag('name', 'keywords', DEFAULT_SEO.keywords);
      setMetaTag('property', 'og:type', 'website');
      setMetaTag('property', 'og:url', DEFAULT_SEO.canonical);
      const can = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (can) can.href = DEFAULT_SEO.canonical;
      document.getElementById('blog-post-schema')?.remove();
    };
  }, [post]);

  const copyArticleUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <article className="pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-6 space-y-8">
        {/* Top Back + Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <a
            href="/#blog"
            onClick={(e) => {
              e.preventDefault();
              onBackHome('blog');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to All Articles</span>
          </a>

          <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500 dark:text-slate-400">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome('home');
              }}
              className="hover:text-indigo-600"
            >
              Home
            </a>{' '}
            /{' '}
            <a
              href="/#blog"
              onClick={(e) => {
                e.preventDefault();
                onBackHome('blog');
              }}
              className="hover:text-indigo-600"
            >
              Blog
            </a>{' '}
            / <span className="text-indigo-600 dark:text-indigo-300">{post.category}</span>
          </nav>
        </div>

        {/* Article Header */}
        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-500/25">
              <BookOpen size={12} />
              <span>{post.category}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
              <Calendar size={13} className="text-indigo-500" />
              {post.date}
            </span>

            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
              <Clock size={13} className="text-indigo-500" />
              {post.readTime}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.14]">
            {post.title}
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              By <strong className="text-slate-900 dark:text-white">Amit Nanda</strong> • WordPress
              Developer (London &amp; UK)
            </p>
            <button
              type="button"
              onClick={copyArticleUrl}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition-colors"
            >
              {copied ? <Check size={14} className="text-emerald-500" /> : <Share2 size={14} />}
              <span>{copied ? 'Link Copied' : 'Share Article'}</span>
            </button>
          </div>
        </header>

        {/* Featured Image */}
        <figure className="rounded-3xl overflow-hidden glass-card border border-slate-200/90 dark:border-white/10 shadow-xl">
          <img
            src={post.featuredImage}
            alt={post.featuredImageAlt}
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
          />
        </figure>

        {/* Article Body */}
        <div className="glass-card rounded-3xl p-7 sm:p-10 space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {section.heading}
              </h2>
              {section.body.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          {/* Key Takeaway */}
          <div className="rounded-2xl p-5 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/80 dark:border-emerald-500/20 flex items-start gap-3">
            <CheckCircle2
              size={20}
              className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
            />
            <p className="text-sm sm:text-base text-emerald-950 dark:text-emerald-200 font-medium">
              <strong>Key Takeaway:</strong> {post.takeaway}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200/80 dark:border-white/10">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-500/20"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Author Hire CTA Banner */}
        <div className="rounded-3xl p-7 sm:p-8 bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-xs font-mono uppercase tracking-wider text-indigo-100">
              Need a WordPress Website?
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold">
              Let&apos;s build your fast, SEO-ready WordPress site.
            </h2>
          </div>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onBackHome('contact');
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-indigo-700 text-sm font-bold shrink-0 hover:bg-indigo-50 transition-colors"
          >
            <span>Hire Amit Nanda</span>
            <ArrowRight size={15} />
          </a>
        </div>

        {/* Related Articles */}
        <section className="space-y-5 pt-4">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            More WordPress &amp; SEO Articles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedPosts.map((rel) => (
              <a
                key={rel.id}
                href={`/blog/${rel.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card card-hover rounded-3xl overflow-hidden flex flex-col group"
              >
                <img
                  src={rel.featuredImage}
                  alt={rel.featuredImageAlt}
                  width={1200}
                  height={630}
                  loading="lazy"
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-5 space-y-2">
                  <span className="text-[11px] font-mono font-semibold text-indigo-600 dark:text-indigo-300">
                    {rel.category} • {rel.readTime}
                  </span>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                    {rel.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
};

export default BlogPostPage;
