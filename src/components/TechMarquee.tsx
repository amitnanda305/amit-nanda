import React from 'react';

const MARQUEE_ITEMS = [
  'WordPress Development',
  'ACF Pro & Custom Post Types',
  'Elementor & Divi',
  'Gutenberg Blocks',
  'WooCommerce',
  'Figma to WordPress',
  'PHP 8',
  'Laravel',
  'Core Web Vitals & SEO',
  'JavaScript & jQuery',
  'Tailwind CSS',
  'Git & GitHub',
];

const Track: React.FC = () => (
  <div className="marquee-track flex shrink-0 items-center gap-4 pr-4">
    {MARQUEE_ITEMS.map((item) => (
      <span
        key={item}
        className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-100/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap shadow-sm"
      >
        <span className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
        {item}
      </span>
    ))}
  </div>
);

/** Seamless infinite horizontal stack marquee ribbon. */
const TechMarquee: React.FC = () => {
  return (
    <div className="marquee-group relative overflow-hidden border-y border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-slate-900/60 backdrop-blur-md py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F9FAFF] dark:from-[#070913] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#F9FAFF] dark:from-[#070913] to-transparent z-10" />

      <div className="flex w-full overflow-hidden">
        <Track />
        <Track />
      </div>
    </div>
  );
};

export default TechMarquee;
