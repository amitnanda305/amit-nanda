import React from 'react';
import {
  ArrowRight,
  Briefcase,
  Code2,
  FolderOpen,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Mouse,
  Rocket,
  Send,
  TrendingUp,
  User,
} from 'lucide-react';
import ProfileCutout from '../assets/profile-cutout.png';
import { PROFILE } from '../data/portfolioData';

const Hero: React.FC = () => {
  const handleScrollLink = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-[94vh] flex flex-col justify-between pt-28 pb-8 overflow-hidden bg-gradient-to-br from-[#F8F8FE] via-white to-[#ECEBFF] dark:from-[#070913] dark:via-[#0b0f21] dark:to-[#13102b]"
    >
      {/* Diagonal soft lavender backdrop sheen on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[52%] h-[115%] bg-gradient-to-bl from-violet-200/55 via-indigo-100/35 to-transparent dark:from-violet-600/15 dark:via-indigo-500/10 -skew-x-12"
      />

      {/* Subtle top-right dot matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:grid grid-cols-6 gap-3 absolute top-24 right-10 opacity-35 dark:opacity-20"
      >
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-violet-400" />
        ))}
      </div>

      {/* Bottom-right flowing wave accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 120"
        fill="none"
        className="pointer-events-none absolute bottom-0 right-0 w-[520px] sm:w-[680px] h-24 sm:h-28 text-violet-600/80 dark:text-violet-700/40"
        preserveAspectRatio="none"
      >
        <path
          d="M120 120C210 118 280 92 365 62C445 34 525 14 600 10V120H120Z"
          fill="currentColor"
        />
      </svg>

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full my-auto py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-sm text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 mx-auto lg:mx-0">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
              <span>WordPress Developer for London &amp; UK Businesses (GMT/BST)</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.12]"
            >
              Hi, I&apos;m{' '}
              <span className="relative inline-block bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-500 bg-clip-text text-transparent pb-1.5">
                {PROFILE.name}.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 18"
                  fill="none"
                  className="absolute left-0 -bottom-1 w-full h-4 text-fuchsia-500/80"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 12C74 4 190 3 276 11"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="block mt-1">
                WordPress &amp;{' '}
                <span className="text-violet-600 dark:text-violet-400">SEO-ready</span>
              </span>
              <span className="block">web builds.</span>
            </h1>

            <p className="text-base sm:text-[17px] text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {PROFILE.tagline}
            </p>

            {/* Buttons & Social Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href="#contact"
                onClick={(e) => handleScrollLink(e, 'contact')}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white text-sm font-semibold shadow-lg shadow-violet-600/30 hover:shadow-violet-600/45 hover:-translate-y-0.5 transition-all"
              >
                <Send size={15} />
                <span>Hire Me / Get in Touch</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#projects"
                onClick={(e) => handleScrollLink(e, 'projects')}
                className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/90 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/15 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:border-violet-400 hover:-translate-y-0.5 transition-all shadow-sm"
              >
                <FolderOpen size={15} className="text-violet-600 dark:text-violet-400" />
                <span>Explore Projects</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Amit Nanda GitHub Profile"
                  className="w-10 h-10 rounded-full bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/15 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-violet-600 hover:border-violet-400 transition-all shadow-sm"
                >
                  <Github size={17} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Amit Nanda LinkedIn Profile"
                  className="w-10 h-10 rounded-full bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/15 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-violet-600 hover:border-violet-400 transition-all shadow-sm"
                >
                  <Linkedin size={17} />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Amit Nanda"
                  className="w-10 h-10 rounded-full bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/15 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-violet-600 hover:border-violet-400 transition-all shadow-sm"
                >
                  <Mail size={17} />
                </a>
              </div>
            </div>

            {/* 3 Metrics Strip */}
            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-violet-100/90 dark:bg-violet-500/15 text-violet-600 dark:text-violet-300 flex items-center justify-center shadow-sm">
                  <Globe size={18} />
                </span>
                <div className="text-left">
                  <p className="font-display text-xl font-bold text-slate-900 dark:text-white leading-tight">
                    35+
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Projects Delivered</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-violet-100/90 dark:bg-violet-500/15 text-violet-600 dark:text-violet-300 flex items-center justify-center shadow-sm">
                  <Code2 size={18} />
                </span>
                <div className="text-left">
                  <p className="font-display text-xl font-bold text-slate-900 dark:text-white leading-tight">
                    3+ Years
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Actual Experience</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-violet-100/90 dark:bg-violet-500/15 text-violet-600 dark:text-violet-300 flex items-center justify-center shadow-sm">
                  <Briefcase size={18} />
                </span>
                <div className="text-left">
                  <p className="font-display text-xl font-bold text-slate-900 dark:text-white leading-tight">
                    IIH Global
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Current Team</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Organic Gradient Blob + Pop-Out Portrait + Floating Cards */}
          <div className="lg:col-span-6 relative flex items-center justify-center pt-4 lg:pt-0">
            <div className="relative w-[330px] sm:w-[440px] lg:w-[490px] h-[380px] sm:h-[460px] lg:h-[500px] flex items-center justify-center">
              {/* Organic purple-to-sky gradient blob */}
              <div
                aria-hidden="true"
                className="absolute bottom-[10%] w-[80%] h-[78%] rounded-[48%_52%_50%_50%/48%_48%_50%_50%] bg-gradient-to-tr from-violet-600 via-indigo-500 to-sky-300 opacity-95 shadow-2xl shadow-violet-500/30"
              />

              {/* Delicate tilted orbital rings */}
              <div
                aria-hidden="true"
                className="absolute bottom-[10%] w-[92%] h-[78%] rounded-full border border-violet-400/50 dark:border-violet-400/30 -rotate-12 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-[8%] w-[88%] h-[84%] rounded-full border border-indigo-300/60 dark:border-indigo-400/25 rotate-12 pointer-events-none"
              />

              {/* Pop-out portrait: head rises freely above blob top, suit clips cleanly to curved blob bottom */}
              <div className="z-10 absolute bottom-[10%] w-[80%] h-[90%] flex items-end justify-center rounded-b-full overflow-hidden">
                <img
                  src={ProfileCutout}
                  alt="Amit Nanda — WordPress Developer for London & UK Businesses"
                  width={420}
                  height={412}
                  loading="eager"
                  className="w-full h-[94%] object-contain object-bottom drop-shadow-[0_14px_24px_rgba(30,27,75,0.2)]"
                />
              </div>

              {/* Floating Card 1: Top-left WordPress Developer */}
              <div className="z-20 absolute top-8 sm:top-10 left-0 sm:left-1 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md border border-white/80 dark:border-white/10 rounded-2xl px-3.5 py-3 shadow-xl -rotate-6 animate-float-slow flex flex-col items-center text-center gap-1.5">
                <span className="p-2 rounded-xl bg-violet-100 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300">
                  <Code2 size={18} />
                </span>
                <div className="text-[11px] leading-tight">
                  <p className="font-bold text-slate-900 dark:text-white">WordPress</p>
                  <p className="text-slate-500 dark:text-slate-400">Developer</p>
                </div>
              </div>

              {/* Floating Card 2: Top-right Fast Performance */}
              <div className="z-20 absolute top-14 sm:top-16 -right-1 sm:right-0 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md border border-white/80 dark:border-white/10 rounded-2xl px-3.5 py-3 shadow-xl rotate-6 animate-float-delayed flex flex-col items-center text-center gap-1.5">
                <span className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300">
                  <Rocket size={18} />
                </span>
                <div className="text-[11px] leading-tight">
                  <p className="font-bold text-slate-900 dark:text-white">Fast</p>
                  <p className="text-slate-500 dark:text-slate-400">Performance</p>
                </div>
              </div>

              {/* Floating Card 3: Bottom-left SEO Optimized */}
              <div className="z-20 absolute bottom-20 sm:bottom-24 -left-2 sm:-left-1 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md border border-white/80 dark:border-white/10 rounded-2xl px-3.5 py-2.5 shadow-xl -rotate-3 animate-float-delayed flex flex-col items-center text-center gap-1">
                <span className="p-1.5 rounded-xl bg-violet-100 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300">
                  <TrendingUp size={16} />
                </span>
                <div className="text-[11px] leading-tight">
                  <p className="font-bold text-slate-900 dark:text-white">SEO</p>
                  <p className="text-slate-500 dark:text-slate-400">Optimized</p>
                </div>
              </div>

              {/* Floating Card 4: Bottom Identity Card */}
              <div className="z-20 absolute bottom-3 sm:bottom-4 right-2 sm:right-4 left-12 sm:left-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-white/80 dark:border-white/10 rounded-2xl px-4 py-3 shadow-2xl -rotate-2 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300 flex items-center justify-center shrink-0">
                    <User size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-slate-900 dark:text-white truncate">
                      {PROFILE.name}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 truncate">
                      <MapPin size={10} className="text-violet-500 shrink-0" />
                      <span>Serving London &amp; UK (GMT/BST)</span>
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-violet-100/80 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 text-[11px] font-semibold shrink-0">
                  WordPress
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Down indicator */}
      <a
        href="#about"
        onClick={(e) => handleScrollLink(e, 'about')}
        className="relative z-10 mt-4 flex items-center justify-center gap-3 text-slate-500 dark:text-slate-400 hover:text-violet-600 transition-colors"
      >
        <span className="w-10 h-px bg-slate-300 dark:bg-white/15" />
        <span className="flex flex-col items-center gap-0.5 text-[11px] font-medium">
          <Mouse size={16} />
          <span>Scroll Down</span>
        </span>
        <span className="w-10 h-px bg-slate-300 dark:bg-white/15" />
      </a>
    </section>
  );
};

export default Hero;
