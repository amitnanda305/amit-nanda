import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import BrandLogo from '../assets/logo.png';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigateSection?: (id: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDark, onToggleTheme, onNavigateSection }) => {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const offset = window.scrollY + 160;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= offset) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      {/* Top Bar: fixed rounded-2xl on mobile (no radius morphing), rounded-full on lg+ */}
      <nav
        aria-label="Primary"
        className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl lg:rounded-full transition-colors duration-200 ${
          scrolled || menuOpen
            ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 shadow-lg shadow-slate-900/5 px-4 sm:px-5 py-2.5'
            : 'bg-transparent px-2 py-2'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a
            href="/#home"
            onClick={(e) => handleAnchorClick(e, 'home')}
            className="flex items-center group focus:outline-none shrink-0 dark:bg-white/95 dark:px-2.5 dark:py-1 dark:rounded-xl transition-transform group-hover:scale-[1.02]"
          >
            <img
              src={BrandLogo}
              alt="Amit Nanda — WordPress Developer"
              width={185}
              height={32}
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </a>

          <div className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-white/80 dark:bg-slate-900/75 backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-sm">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`/#${link.id}`}
                  onClick={(e) => handleAnchorClick(e, link.id)}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-white dark:bg-violet-500/20 text-violet-600 dark:text-violet-300 font-semibold shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2.5 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-violet-400 transition-colors shadow-sm"
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <a
              href="/#contact"
              onClick={(e) => handleAnchorClick(e, 'contact')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold whitespace-nowrap shrink-0 shadow-md shadow-violet-600/25 hover:brightness-110 transition-all"
            >
              <span>Hire Me</span>
              <ArrowRight size={14} />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="lg:hidden p-2.5 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200 shadow-sm"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Detached single-column mobile drawer: clean rounded-2xl with zero radius morphing */}
      {menuOpen && (
        <div className="pointer-events-auto lg:hidden max-w-7xl mx-auto mt-2 p-3 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200/90 dark:border-white/10 shadow-xl flex flex-col space-y-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`/#${link.id}`}
                onClick={(e) => handleAnchorClick(e, link.id)}
                className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition-colors ${
                  isActive
                    ? 'bg-violet-50 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300 font-semibold'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                <span>{link.label}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-violet-600" />}
              </a>
            );
          })}

          <a
            href="/#contact"
            onClick={(e) => handleAnchorClick(e, 'contact')}
            className="sm:hidden mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold shadow-md"
          >
            <span>Hire Me</span>
            <ArrowRight size={15} />
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
