import React, { useEffect, useState } from 'react';
import About from './components/About';
import Blog from './components/Blog';
import BlogPostPage from './components/BlogPostPage';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import ScrollProgress from './components/ScrollProgress';
import Skills from './components/Skills';
import TechMarquee from './components/TechMarquee';
import { BLOG_POSTS } from './data/blogData';
import { initGtm, trackEvent } from './utils/analytics';

function getSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/blog\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

interface AppProps {
  initialPath?: string;
}

const App: React.FC<AppProps> = ({ initialPath }) => {
  const [isDark, setIsDark] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    getSlugFromPath(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/'))
  );

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    initGtm();
  }, []);

  useEffect(() => {
    trackEvent('virtual_pageview', {
      page_path: window.location.pathname,
      page_title: document.title,
    });
  }, [activeSlug]);

  useEffect(() => {
    const onPopState = () => {
      setActiveSlug(getSlugFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateHomeSection = (sectionId?: string) => {
    if (activeSlug) {
      const targetUrl = sectionId && sectionId !== 'home' ? `/#${sectionId}` : '/';
      window.history.pushState({}, '', targetUrl);
      setActiveSlug(null);
      window.setTimeout(() => {
        if (sectionId && sectionId !== 'home') {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activePost = activeSlug ? BLOG_POSTS.find((p) => p.slug === activeSlug) : undefined;

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgress />
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigateSection={navigateHomeSection}
      />
      <main className="flex-1">
        {activePost ? (
          <BlogPostPage post={activePost} onBackHome={navigateHomeSection} />
        ) : (
          <>
            <Hero />
            <TechMarquee />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Blog />
            <Contact />
          </>
        )}
      </main>
      <Footer onNavigateSection={navigateHomeSection} />
    </div>
  );
};

export default App;
