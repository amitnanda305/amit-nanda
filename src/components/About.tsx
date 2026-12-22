import React from 'react';
import { Code2, Gauge, Layers, Smartphone } from 'lucide-react';
import { CRAFT_PILLARS, STATS } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const PILLAR_ICONS = {
  indigo: {
    Icon: Code2,
    classes: 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-indigo-500/25',
  },
  violet: {
    Icon: Layers,
    classes: 'bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white shadow-violet-500/25',
  },
  cyan: {
    Icon: Smartphone,
    classes: 'bg-gradient-to-br from-sky-500 to-cyan-500 text-white shadow-sky-500/25',
  },
  emerald: {
    Icon: Gauge,
    classes: 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-emerald-500/25',
  },
} as const;

const PillarTrack: React.FC = () => (
  <div className="marquee-track-slow flex shrink-0 items-stretch gap-5 pr-5">
    {CRAFT_PILLARS.map((pillar) => {
      const { Icon, classes } = PILLAR_ICONS[pillar.tone];
      return (
        <div
          key={pillar.title}
          className="w-[300px] sm:w-[340px] shrink-0 glass-card card-hover rounded-3xl p-6 flex flex-col justify-between gap-4 group"
        >
          <div className="flex items-center justify-between gap-3">
            <div
              className={`p-3 rounded-2xl shadow-md ${classes} group-hover:scale-105 transition-transform`}
            >
              <Icon size={22} />
            </div>
            <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-500/20">
              {pillar.tag}
            </span>
          </div>

          <div>
            <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg">
              {pillar.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
              {pillar.description}
            </p>
          </div>
        </div>
      );
    })}
  </div>
);

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Custom WordPress engineering built for speed & SEO"
            subtitle="3+ years of WordPress, ACF Pro, WooCommerce, Laravel, and responsive front-end craftsmanship."
          />
        </Reveal>

        {/* Developer Story + Stats Bento */}
        <Reveal className="mb-10">
          <div className="glass-card rounded-3xl p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-xs font-mono font-medium text-indigo-700 dark:text-indigo-300">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                <span>DEVELOPER STORY</span>
              </div>

              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
                I&apos;m <strong className="text-slate-900 dark:text-white">Amit Nanda</strong>, a
                dedicated WordPress Developer serving{' '}
                <strong className="text-slate-900 dark:text-white">
                  London &amp; UK businesses and digital agencies
                </strong>{' '}
                (with full GMT/BST collaboration hours), bringing{' '}
                <strong className="text-slate-900 dark:text-white">3+ years</strong> of hands-on
                industry experience and{' '}
                <strong className="text-slate-900 dark:text-white">35+ live websites</strong>{' '}
                shipped internationally. My career spans Laravel ERP engineering at Shami
                Innovation, UI development at CodSoft™, WordPress theme delivery at Cypherox
                Technologies, an 11-month WordPress &amp; web tenure at Equitysoft Technologies, and
                building enterprise WordPress platforms at IIH Global.
              </p>

              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                From pixel-accurate Figma-to-WordPress conversion in Elementor, Divi, and Gutenberg
                to dynamic ACF Pro architectures, WooCommerce stores, Core Web Vitals tuning, and
                technical SEO—I engineer fast, search-friendly websites built to convert.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-indigo-50/90 to-purple-50/70 dark:from-white/[0.05] dark:to-white/[0.02] border border-indigo-100/80 dark:border-white/10"
                >
                  <p className="font-display text-2xl sm:text-3xl font-bold gradient-text">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Continuous-scrolling Carousel Marquee of Craft & Capabilities */}
      <Reveal delayMs={80}>
        <div className="marquee-group relative max-w-[1440px] mx-auto overflow-x-hidden py-7 -my-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#F9FAFF] dark:from-[#070913] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#F9FAFF] dark:from-[#070913] to-transparent z-10" />

          <div className="flex w-full py-2">
            <PillarTrack />
            <PillarTrack />
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default About;
