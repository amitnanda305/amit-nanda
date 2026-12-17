import React, { useState } from 'react';
import {
  Braces,
  Code2,
  GitBranch,
  Globe,
  Layers,
  LayoutGrid,
  LucideIcon,
  Palette,
  ShoppingBag,
  TrendingUp,
  Wind,
} from 'lucide-react';
import { SKILLS, SkillCategory } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'WordPress & CMS',
  'Backend & Core',
  'Frontend & UI',
];

const SKILL_ICON_MAP: Record<string, LucideIcon> = {
  WordPress: Globe,
  'Elementor, Divi & Gutenberg': LayoutGrid,
  'WooCommerce & ACF Pro': ShoppingBag,
  'Technical SEO & Speed': TrendingUp,
  PHP: Code2,
  Laravel: Layers,
  'JavaScript & jQuery': Braces,
  'HTML5 & CSS3': Palette,
  'Tailwind CSS & Bootstrap': Wind,
  'Git & GitHub': GitBranch,
};

const Skills: React.FC = () => {
  const [selected, setSelected] = useState<'All' | SkillCategory>('All');

  const visibleSkills =
    selected === 'All' ? SKILLS : SKILLS.filter((skill) => skill.category === selected);

  return (
    <section id="skills" className="py-24 relative bg-slate-100/60 dark:bg-white/[0.02]">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Tech Stack"
            title="WordPress & Web Expertise"
            subtitle="Custom WordPress themes, ACF Pro, Elementor, Divi, Gutenberg, WooCommerce, PHP, Laravel & Technical SEO."
          />
        </Reveal>

        <Reveal className="flex flex-wrap justify-center gap-2.5 mb-12">
          {CATEGORIES.map((category) => {
            const active = selected === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelected(category)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white shadow-lg shadow-indigo-500/25'
                    : 'glass-card text-slate-600 dark:text-slate-300 hover:border-indigo-400'
                }`}
              >
                {category}
              </button>
            );
          })}
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleSkills.map((skill, index) => {
            const Icon = SKILL_ICON_MAP[skill.name] ?? Code2;
            return (
              <Reveal key={skill.name} delayMs={index * 45}>
                <div className="glass-card card-hover rounded-3xl p-6 h-full flex flex-col justify-between gap-5 group">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`p-3 rounded-2xl bg-gradient-to-br ${skill.accent} text-white shadow-md group-hover:scale-110 transition-transform shrink-0`}
                      >
                        <Icon size={20} />
                      </span>
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {skill.category}
                        </span>
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                          {skill.name}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                          {skill.summary}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200">
                      {skill.level}%
                    </span>
                  </div>

                  <div className="w-full h-2.5 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${skill.accent}`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
