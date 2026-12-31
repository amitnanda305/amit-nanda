import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import BrandLogo from '../assets/logo.png';
import { PROFILE } from '../data/portfolioData';

const QUICK_LINKS = [
  { href: '/#home', id: 'home', label: 'Home' },
  { href: '/#about', id: 'about', label: 'About' },
  { href: '/#skills', id: 'skills', label: 'Skills' },
  { href: '/#experience', id: 'experience', label: 'Experience' },
  { href: '/#projects', id: 'projects', label: 'Projects' },
  { href: '/#blog', id: 'blog', label: 'Blog' },
  { href: '/#contact', id: 'contact', label: 'Contact' },
];

const SERVICES = [
  'Custom WordPress & ACF Pro',
  'Figma-to-WordPress Conversion',
  'WooCommerce & B2B Catalogs',
  'Core Web Vitals & Technical SEO',
  'PHP & Laravel Web Applications',
];

interface FooterProps {
  onNavigateSection?: (id: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigateSection }) => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-950/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200/80 dark:border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-block dark:bg-white/95 dark:px-3 dark:py-1.5 dark:rounded-xl">
              <img
                src={BrandLogo}
                alt="Amit Nanda — WordPress Developer"
                width={185}
                height={32}
                className="h-8 w-auto object-contain"
              />
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              WordPress Developer serving London &amp; UK businesses and agencies with 3+ years of
              experience and 35+ live websites delivered—fast, SEO-ready, mobile-first builds.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Amit Nanda GitHub"
                className="p-2.5 rounded-xl glass-card text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
              >
                <Github size={18} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Amit Nanda LinkedIn"
                className="p-2.5 rounded-xl glass-card text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Amit Nanda"
                className="p-2.5 rounded-xl glass-card text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 md:grid-cols-1 gap-2">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    if (onNavigateSection) {
                      e.preventDefault();
                      onNavigateSection(link.id);
                    }
                  }}
                  className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Services & Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Services &amp; Contact
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
              {SERVICES.map((service) => (
                <li key={service} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
              <p className="flex items-center gap-2">
                <Mail size={13} className="text-indigo-500 shrink-0" />
                <a href={`mailto:${PROFILE.email}`} className="hover:text-indigo-600">
                  {PROFILE.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={13} className="text-indigo-500 shrink-0" />
                <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="hover:text-indigo-600">
                  {PROFILE.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={13} className="text-indigo-500 shrink-0" />
                <span>{PROFILE.location}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-400 text-center sm:text-left">
            &copy; {new Date().getFullYear()} {PROFILE.name}. WordPress Developer for London &amp;
            UK Businesses. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-600 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
