import { renderToStaticMarkup } from 'react-dom/server';
import { BLOG_POSTS, BlogPost } from './data/blogData';
import {
  CRAFT_PILLARS,
  EXPERIENCES,
  PROFILE,
  SKILLS,
  STATS,
} from './data/portfolioData';

function getSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/blog\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function SemanticHeader() {
  return (
    <header>
      <nav aria-label="Primary">
        <a href="/#home">{PROFILE.name} — WordPress Developer</a>
        <ul>
          <li><a href="/#home">Home</a></li>
          <li><a href="/#about">About</a></li>
          <li><a href="/#skills">Skills</a></li>
          <li><a href="/#experience">Experience</a></li>
          <li><a href="/#projects">Projects</a></li>
          <li><a href="/#blog">Blog</a></li>
          <li><a href="/#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

function SemanticFooter() {
  return (
    <footer>
      <p>
        WordPress Developer serving London &amp; UK businesses and agencies with 3+ years of
        experience and 35+ live websites delivered—fast, SEO-ready, mobile-first builds.
      </p>
      <p>
        Email: <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> | Phone:{' '}
        <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>{PROFILE.phone}</a> |{' '}
        {PROFILE.location}
      </p>
      <p>
        &copy; {new Date().getFullYear()} {PROFILE.name}. WordPress Developer for London &amp; UK
        Businesses. All rights reserved.
      </p>
    </footer>
  );
}

function HomeSeoShell() {
  return (
    <div id="seo-prerender">
      <SemanticHeader />
      <main>
        <section id="home">
          <p>WordPress Developer for London &amp; UK Businesses (GMT/BST)</p>
          <h1>Hi, I&apos;m {PROFILE.name}. WordPress &amp; SEO-ready web builds.</h1>
          <p>{PROFILE.tagline}</p>
          <p>
            <a href="#contact">Hire Me / Get in Touch</a> |{' '}
            <a href="#projects">Explore Projects</a>
          </p>
          <ul>
            {STATS.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong> {s.label}
              </li>
            ))}
          </ul>
        </section>

        <section id="about">
          <h2>Custom WordPress engineering built for speed &amp; SEO</h2>
          <p>
            I&apos;m {PROFILE.name}, a dedicated WordPress Developer serving London &amp; UK
            businesses and digital agencies (with full GMT/BST collaboration hours), bringing 3+
            years of hands-on industry experience and 35+ live websites shipped internationally.
            My career spans Laravel ERP engineering at Shami Innovation, UI development at
            CodSoft™, WordPress theme delivery at Cypherox Technologies, an 11-month WordPress
            &amp; web tenure at Equitysoft Technologies, and building enterprise WordPress
            platforms at IIH Global.
          </p>
          <p>
            From pixel-accurate Figma-to-WordPress conversion in Elementor, Divi, and Gutenberg to
            dynamic ACF Pro architectures, WooCommerce stores, Core Web Vitals tuning, and
            technical SEO—I engineer fast, search-friendly websites built to convert.
          </p>
          <ul>
            {CRAFT_PILLARS.map((pillar) => (
              <li key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills">
          <h2>WordPress &amp; Web Expertise</h2>
          <p>
            Custom WordPress themes, ACF Pro, Elementor, Divi, Gutenberg, WooCommerce, PHP,
            Laravel &amp; Technical SEO.
          </p>
          <ul>
            {SKILLS.map((skill) => (
              <li key={skill.name}>
                <h3>{skill.name} ({skill.category})</h3>
                <p>{skill.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience">
          <h2>Work Experience</h2>
          <p>
            A timeline of my professional journey across global agencies and engineering teams.
          </p>
          {EXPERIENCES.map((exp) => (
            <article key={`${exp.company}-${exp.period}`}>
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
        </section>

        <section id="projects" data-nosnippet>
          <h2>Custom WordPress Website Portfolio</h2>
          <p>
            35+ custom WordPress and WooCommerce websites delivered across SaaS marketing platforms,
            B2B product catalogs, local service websites, and healthcare portals. Contact me
            directly to request a tailored walkthrough of live client work.
          </p>
        </section>

        <section id="blog">
          <h2>WordPress, Speed &amp; SEO Blog</h2>
          <p>
            Practical engineering notes on modern WordPress development, ACF architecture, Core Web
            Vitals, AI Search (GEO), and technical SEO.
          </p>
          {BLOG_POSTS.map((post) => (
            <article key={post.id}>
              <h3>
                <a href={`/blog/${post.slug}`}>{post.title}</a>
              </h3>
              <p>{post.category} • {post.date} • {post.readTime}</p>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </section>

        <section id="contact">
          <h2>Let&apos;s build your next UK WordPress website</h2>
          <p>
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

function BlogSeoShell({ post }: { post: BlogPost }) {
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);
  return (
    <div id="seo-prerender">
      <SemanticHeader />
      <main>
        <article>
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a> / <a href="/#blog">Blog</a> / <span>{post.category}</span>
          </nav>
          <p>{post.category} • {post.date} • {post.readTime}</p>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <p>By Amit Nanda • WordPress Developer (London &amp; UK)</p>
          <img
            src={post.featuredImage}
            alt={post.featuredImageAlt}
            width={1200}
            height={630}
          />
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
          <section>
            <h2>Let&apos;s build your fast, SEO-ready WordPress site.</h2>
            <p>Need a WordPress Website? <a href="/#contact">Hire Amit Nanda</a></p>
          </section>
          <section>
            <h2>More WordPress &amp; SEO Articles</h2>
            <ul>
              {relatedPosts.map((rel) => (
                <li key={rel.id}>
                  <a href={`/blog/${rel.slug}`}>{rel.title}</a> ({rel.category} • {rel.readTime})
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

export function render(url: string): string {
  const slug = getSlugFromPath(url);
  const post = slug ? BLOG_POSTS.find((p) => p.slug === slug) : undefined;
  return renderToStaticMarkup(post ? <BlogSeoShell post={post} /> : <HomeSeoShell />);
}
