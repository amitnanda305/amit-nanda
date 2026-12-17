import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

/** Consistent editorial section header shared across portfolio sections. */
const SectionHeading: React.FC<SectionHeadingProps> = ({ eyebrow, title, subtitle }) => {
  return (
    <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
      <span className="inline-block px-3.5 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h2>
      <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
};

export default SectionHeading;
