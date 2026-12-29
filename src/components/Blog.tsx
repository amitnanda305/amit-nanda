import React, { useState } from 'react';
import { ArrowRight, BookOpen, Calendar, Clock, Sparkles } from 'lucide-react';
import { BLOG_POSTS, BlogCategory } from '../data/blogData';
import { trackEvent } from '../utils/analytics';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const BLOG_FILTERS: Array<'All' | BlogCategory> = [
  'All',
  'WordPress Trends',
  'Performance & SEO',
  'ACF & Architecture',
  'Technical SEO',
];

const Blog: React.FC = () => {
  const [filter, setFilter] = useState<'All' | BlogCategory>('All');

  const visiblePosts =
    filter === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((post) => post.category === filter);

  return (
    <section id="blog" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Insights & Trending Topics"
            title="WordPress, Speed & SEO Blog"
            subtitle="Practical engineering notes on modern WordPress development, ACF architecture, Core Web Vitals, and technical SEO."
          />
        </Reveal>

        <Reveal className="flex flex-wrap justify-center gap-2.5 mb-12">
          {BLOG_FILTERS.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                filter === category
                  ? 'bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'glass-card text-slate-600 dark:text-slate-300 hover:border-indigo-400'
              }`}
            >
              {category}
            </button>
          ))}
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {visiblePosts.map((post, idx) => (
            <Reveal key={post.id} delayMs={idx * 60}>
              <article className="glass-card card-hover rounded-3xl overflow-hidden h-full flex flex-col justify-between group">
                <a
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden bg-slate-100 dark:bg-slate-800"
                >
                  <img
                    src={post.featuredImage}
                    alt={post.featuredImageAlt}
                    width={1200}
                    height={630}
                    loading="lazy"
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </a>

                <div className="p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-500/25">
                        <BookOpen size={12} />
                        <span>{post.category}</span>
                      </span>

                      <div className="flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={12} className="text-indigo-500" />
                          {post.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={12} className="text-indigo-500" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors leading-snug">
                      <a
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {post.title}
                      </a>
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-white/10"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-200/80 dark:border-white/10">
                      {post.featured ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
                          <Sparkles size={13} />
                          Trending Topic
                        </span>
                      ) : (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          By Amit Nanda
                        </span>
                      )}

                      <a
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('blog_article_click', {
                            article_slug: post.slug,
                            article_category: post.category,
                          })
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-300 group-hover:translate-x-1 transition-transform duration-300"
                      >
                        <span>Read Article</span>
                        <ArrowRight size={15} />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
