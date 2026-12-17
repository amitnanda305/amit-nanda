import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateTimeline = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.55;
      const raw = (triggerY - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress(clamped);

      let latestActive = -1;
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const itemRect = el.getBoundingClientRect();
        if (itemRect.top <= triggerY) {
          latestActive = idx;
        }
      });
      setActiveIndex(Math.max(0, latestActive));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTimeline);
    };

    updateTimeline();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Career Path"
            title="Work Experience"
            subtitle="A scroll-linked timeline of my professional journey across global agencies and tech teams."
          />
        </Reveal>

        <div ref={containerRef} className="relative">
          {/* Vertical track background (left on mobile, between cols on md+) */}
          <div className="absolute left-4 md:left-[33.333%] top-4 bottom-4 w-[3px] -translate-x-1/2 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
            {/* Scroll-driven glowing progress beam */}
            <div
              className="w-full rounded-full bg-gradient-to-b from-indigo-500 via-violet-500 to-fuchsia-500 transition-[height] duration-75 ease-out"
              style={{ height: `${scrollProgress * 100}%` }}
            />
          </div>

          {/* Glowing beam head dot */}
          <div
            className="pointer-events-none absolute left-4 md:left-[33.333%] -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-fuchsia-500 shadow-[0_0_16px_4px_rgba(217,70,239,0.55)] transition-[top] duration-75 ease-out z-20"
            style={{ top: `calc(1rem + ${scrollProgress} * (100% - 2rem))` }}
          />

          <div className="space-y-12 md:space-y-16">
            {EXPERIENCES.map((exp, idx) => {
              const reached = idx <= activeIndex && scrollProgress > 0.02;

              return (
                <div
                  key={`${exp.company}-${exp.period}`}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className="relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start pl-11 md:pl-0"
                >
                  {/* Milestone Node */}
                  <div
                    className={`absolute left-4 md:left-[33.333%] top-2 md:top-3 -translate-x-1/2 z-10 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                      reached || exp.current
                        ? 'bg-gradient-to-br from-indigo-600 to-fuchsia-600 border-white dark:border-slate-900 text-white shadow-lg shadow-indigo-500/35 scale-105'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-white/20 text-slate-400'
                    }`}
                  >
                    <Briefcase size={15} />
                  </div>

                  {/* Left Sticky Column: Date, Company & Duration */}
                  <div className="md:col-span-4 md:pr-10 md:sticky md:top-28 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-xs font-mono font-semibold text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-500/25">
                        <Calendar size={12} />
                        {exp.period}
                      </span>
                      {exp.current ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/25">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Current
                        </span>
                      ) : (
                        exp.duration && (
                          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">
                            {exp.duration}
                          </span>
                        )
                      )}
                    </div>

                    <h3
                      className={`font-display text-xl sm:text-2xl font-bold transition-colors duration-300 ${
                        reached || exp.current
                          ? 'text-slate-900 dark:text-white'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {exp.company}
                    </h3>

                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <MapPin size={12} className="text-indigo-500" />
                      <span>{exp.location}</span>
                    </p>
                  </div>

                  {/* Right Column: Role & Achievements Card */}
                  <div className="md:col-span-8 md:pl-8">
                    <div
                      className={`glass-card card-hover rounded-3xl p-6 sm:p-8 transition-all duration-300 ${
                        reached || exp.current
                          ? 'border-indigo-200 dark:border-indigo-500/30 shadow-[0_18px_45px_-12px_rgba(79,70,229,0.16)]'
                          : 'opacity-90'
                      }`}
                    >
                      <h4 className="font-display text-lg sm:text-xl font-bold text-indigo-600 dark:text-indigo-300 mb-2">
                        {exp.role}
                      </h4>

                      <p className="text-slate-600 dark:text-slate-300 mb-5 leading-relaxed">
                        {exp.description}
                      </p>

                      <ul className="space-y-2.5 mb-5">
                        {exp.achievements.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-indigo-500 dark:text-indigo-400 shrink-0 mt-0.5"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200/80 dark:border-white/10">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-500/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
