import { renderToStaticMarkup } from 'react-dom/server';
import { BLOG_POSTS, BlogPost } from './data/blogData';
import {
  CRAFT_PILLARS,
  EXPERIENCES,
  PROFILE,
  SKILLS,
  STATS,
} from './data/portfolioData';

export interface SsrAssets {
  logoUrl: string;
  profileUrl: string;
}

function getSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/blog\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function SemanticHeader({ logoUrl }: { logoUrl: string }) {
  return (
    <header className="ssr-header">
      <nav aria-label="Primary" className="ssr-nav">
        <a href="/#home">
          <img
            src={logoUrl}
            alt="Amit Nanda — WordPress Developer"
            width={185}
            height={32}
            className="ssr-logo"
          />
        </a>
        <ul className="ssr-nav-list">
          <li><a href="/#home">Home</a></li>
          <li><a href="/#about">About</a></li>
          <li><a href="/#skills">Skills</a></li>
          <li><a href="/#experience">Experience</a></li>
          <li><a href="/#projects">Projects</a></li>
          <li><a href="/#blog">Blog</a></li>
          <li><a href="/#contact">Contact</a></li>
        </ul>
        <a href="/#contact" className="ssr-hire-btn">Hire Me</a>
      </nav>
    </header>
  );
}

function SemanticFooter() {
  return (
    <footer className="ssr-footer">
      <p>
        WordPress Developer serving London &amp; UK businesses and agencies with 3+ years of
        experience and 35+ live websites delivered—fast, SEO-ready, mobile-first builds.
      </p>
      <p>
        <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> •{' '}
        <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>{PROFILE.phone}</a> •{' '}
        {PROFILE.location}
      </p>
      <p>
        &copy; {new Date().getFullYear()} {PROFILE.name}. WordPress Developer for London &amp; UK
        Businesses. All rights reserved.
      </p>
    </footer>
  );
}

function HomeSeoShell({ assets }: { assets: SsrAssets }) {
  return (
    <div id="seo-prerender">
      <SemanticHeader logoUrl={assets.logoUrl} />
      <main>
        <section id="home" className="ssr-hero">
          <div className="ssr-hero-left">
            <span className="ssr-pill">
              WordPress Developer for London &amp; UK Businesses (GMT/BST)
            </span>
            <h1>
              Hi, I&apos;m <span className="ssr-grad">{PROFILE.name}.</span> WordPress &amp;{' '}
              <span className="ssr-grad">SEO-ready</span> web builds.
            </h1>
            <p className="ssr-lead">{PROFILE.tagline}</p>
            <div className="ssr-cta-row">
              <a href="#contact" className="ssr-btn-primary">Hire Me / Get in Touch</a>
              <a href="#projects" className="ssr-btn-secondary">Explore Projects</a>
            </div>
            <ul className="ssr-stats">
              {STATS.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="ssr-hero-right">
            <div className="ssr-portrait-circle">
              <img
                src={assets.profileUrl}
                alt="Amit Nanda — WordPress Developer for London & UK Businesses"
                width={420}
                height={412}
                loading="eager"
              />
            </div>
          </div>
        </section>

        <section id="about" className="ssr-section">
          <h2>Custom WordPress engineering built for speed &amp; SEO</h2>
          <p className="ssr-lead">
            I&apos;m {PROFILE.name}, a dedicated WordPress Developer serving London &amp; UK
            businesses and digital agencies (with full GMT/BST collaboration hours), bringing 3+
            years of hands-on industry experience and 35+ live websites shipped internationally. My
            career spans Laravel ERP engineering at Shami Innovation, UI development at CodSoft™,
            WordPress theme delivery at Cypherox Technologies, an 11-month WordPress &amp; web
            tenure at Equitysoft Technologies, and building enterprise WordPress platforms at IIH
            Global.
          </p>
          <p className="ssr-lead">
            From pixel-accurate Figma-to-WordPress conversion in Elementor, Divi, and Gutenberg to
            dynamic ACF Pro architectures, WooCommerce stores, Core Web Vitals tuning, and technical
            SEO—I engineer fast, search-friendly websites built to convert.
          </p>
          <ul className="ssr-grid">
            {CRAFT_PILLARS.map((pillar) => (
              <li key={pillar.title} className="ssr-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="ssr-section">
          <h2>WordPress &amp; Web Expertise</h2>
          <p className="ssr-lead">
            Custom WordPress themes, ACF Pro, Elementor, Divi, Gutenberg, WooCommerce, PHP, Laravel
            &amp; Technical SEO.
          </p>
          <ul className="ssr-grid">
            {SKILLS.map((skill) => (
              <li key={skill.name} className="ssr-card">
                <h3>{skill.name} ({skill.category})</h3>
                <p>{skill.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className="ssr-section">
          <h2>Work Experience</h2>
          <div className="ssr-grid">
            {EXPERIENCES.map((exp) => (
              <article key={`${exp.company}-${exp.period}`} className="ssr-card">
                <h3>{exp.role} — {exp.company}</h3>
                <p>
                  {exp.period}
                  {exp.duration ? ` (${exp.duration})` : ''} • {exp.location}
                </p>
                <p>{exp.description}</p>
                <ul>
                  {exp.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="ssr-section" data-nosnippet>
          <h2>Custom WordPress Website Portfolio</h2>
          <div className="ssr-card">
            <h3>35+ Custom WordPress &amp; WooCommerce Websites Delivered</h3>
            <p>
              Across SaaS marketing platforms, B2B product catalogs, local service websites, and
              healthcare portals—contact me directly to request a tailored walkthrough of live
              client work.
            </p>
          </div>
        </section>

        <section id="blog" className="ssr-section">
          <h2>WordPress, Speed &amp; SEO Blog</h2>
          <div className="ssr-grid">
            {BLOG_POSTS.map((post) => (
              <article key={post.id} className="ssr-card">
                <h3><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
                <p>{post.category} • {post.date} • {post.readTime}</p>
                <p>{post.excerpt}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="ssr-section">
          <h2>Let&apos;s build your next UK WordPress website</h2>
          <p className="ssr-lead">
            Working on GMT/BST hours for London &amp; UK businesses and digital agencies — custom
            WordPress themes, ACF Pro builds, WooCommerce stores, speed optimisation, and Laravel
            web systems.
          </p>
          <p>
            GitHub: <a href={PROFILE.github}>{PROFILE.github}</a> | LinkedIn:{' '}
            <a href={PROFILE.linkedin}>{PROFILE.linkedin}</a>
          </p>
        </section>
      </main>
      <SemanticFooter />
    </div>
  );
}

function BlogSeoShell({ post, assets }: { post: BlogPost; assets: SsrAssets }) {
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);
  return (
    <div id="seo-prerender">
      <SemanticHeader logoUrl={assets.logoUrl} />
      <main className="ssr-blog">
        <article>
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a> / <a href="/#blog">Blog</a> / <span>{post.category}</span>
          </nav>
          <p className="ssr-pill">{post.category} • {post.date} • {post.readTime}</p>
          <h1>{post.title}</h1>
          <p className="ssr-lead">{post.excerpt}</p>
          <p>By <strong>Amit Nanda</strong> • WordPress Developer (London &amp; UK)</p>
          <img
            src={post.featuredImage}
            alt={post.featuredImageAlt}
            width={1200}
            height={630}
            className="ssr-blog-cover"
          />
          <div className="ssr-card">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </section>
            ))}
            <p><strong>Key Takeaway:</strong> {post.takeaway}</p>
            <p>Tags: {post.tags.join(', ')}</p>
          </div>
          <section className="ssr-section">
            <h2>More WordPress &amp; SEO Articles</h2>
            <ul className="ssr-grid">
              {relatedPosts.map((rel) => (
                <li key={rel.id} className="ssr-card">
                  <h3><a href={`/blog/${rel.slug}`}>{rel.title}</a></h3>
                  <p>{rel.category} • {rel.readTime}</p>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
      <SemanticFooter />
    </div>
  );
}

export function render(
  url: string,
  assets: SsrAssets = { logoUrl: '/favicon.png', profileUrl: '/og-cover.png' }
): string {
  const slug = getSlugFromPath(url);
  const post = slug ? BLOG_POSTS.find((p) => p.slug === slug) : undefined;
  return renderToStaticMarkup(
    post ? <BlogSeoShell post={post} assets={assets} /> : <HomeSeoShell assets={assets} />
  );
}
