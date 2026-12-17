import React from 'react';
import { Calendar, HeartHandshake, LucideIcon, Scale } from 'lucide-react';
import { MockupVariant } from '../data/portfolioData';

interface ProjectMockupProps {
  variant: MockupVariant;
  title: string;
  image?: string;
}

const STUDIO_CARDS: Record<
  'care-advisory' | 'legal-portal' | 'social-saas',
  {
    bg: string;
    badge: string;
    headline: string;
    subline: string;
    pills: string[];
    cta: string;
    accentBtn: string;
    Icon: LucideIcon;
  }
> = {
  'care-advisory': {
    bg: 'from-amber-50 via-orange-50 to-rose-50 dark:from-amber-950/50 dark:via-slate-900 dark:to-slate-950',
    badge: 'Senior Care Advisory',
    headline: 'Trusted Assisted Living Guidance',
    subline: 'Memory care, assisted living placement & local family support.',
    pills: ['Assisted Living', 'Memory Care', 'Free Advisory'],
    cta: 'Speak With an Advisor',
    accentBtn: 'bg-amber-600 text-white',
    Icon: HeartHandshake,
  },
  'legal-portal': {
    bg: 'from-slate-100 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-blue-950/60 dark:to-slate-950',
    badge: 'Legal Practice Portal',
    headline: 'Personal Injury Representation',
    subline: 'Practice areas, case results & client-first consultation flow.',
    pills: ['Auto Claims', 'Case Evaluation', 'Trust Focused'],
    cta: 'Free Case Review',
    accentBtn: 'bg-slate-900 dark:bg-indigo-600 text-white',
    Icon: Scale,
  },
  'social-saas': {
    bg: 'from-violet-100 via-fuchsia-50 to-rose-100 dark:from-violet-950/60 dark:via-slate-900 dark:to-fuchsia-950/40',
    badge: 'Automation SaaS',
    headline: 'Plan, Schedule & Publish Smarter',
    subline: 'Automated social content calendar & multi-channel queue analytics.',
    pills: ['Auto Queue', 'Calendar View', 'Team Analytics'],
    cta: 'Start Scheduling',
    accentBtn: 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white',
    Icon: Calendar,
  },
};

/** Displays bespoke project preview artwork or studio web UI card (client data loaded outside indexed bundle). */
const ProjectMockup: React.FC<ProjectMockupProps> = ({ variant, title, image }) => {
  if (image) {
    return (
      <div className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={image}
          alt={`${title} — Custom WordPress Web Showcase`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
    );
  }

  const card =
    STUDIO_CARDS[variant as 'care-advisory' | 'legal-portal' | 'social-saas'] ??
    STUDIO_CARDS['social-saas'];
  const { Icon } = card;

  return (
    <div
      className={`relative h-52 w-full overflow-hidden bg-gradient-to-br ${card.bg} p-4 flex items-center justify-center`}
    >
      <div className="w-full max-w-[94%] rounded-2xl bg-white/95 dark:bg-slate-900/95 shadow-xl border border-white/80 dark:border-white/10 p-4 space-y-2.5 group-hover:scale-[1.03] transition-transform duration-500">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold text-slate-500 dark:text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {card.badge}
          </span>
          <span className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
            <Icon size={14} />
          </span>
        </div>

        <div>
          <p className="font-display text-sm font-bold text-slate-900 dark:text-white leading-snug">
            {card.headline}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
            {card.subline}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap gap-1">
            {card.pills.slice(0, 2).map((pill) => (
              <span
                key={pill}
                className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-[10px] font-medium text-slate-700 dark:text-slate-200"
              >
                {pill}
              </span>
            ))}
          </div>
          <span
            className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold shrink-0 ${card.accentBtn}`}
          >
            {card.cta}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectMockup;
