import { useRef } from 'react';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { profile } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon, XIcon } from './SocialIcons';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, shouldReduceMotion ? 1 : 0]);

  return (
    <section id="top" ref={containerRef} className="relative pt-[72px] pb-16 hero-grid-pattern overflow-hidden">
      {/* Animated Grid Tracer Dots (Much More Visible) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden z-0"
        aria-hidden="true"
      >
        <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Glowing Dot 1 - Moving Left to Right */}
          <circle
            cx="10%"
            cy="20%"
            r="5"
            fill="#6366f1"
            filter="url(#glow)"
            className="animate-grid-dot-x"
            style={{ animationDelay: '0s' }}
          />

          {/* Glowing Dot 2 - Moving Left to Right */}
          <circle
            cx="80%"
            cy="60%"
            r="5"
            fill="#06b6d4"
            filter="url(#glow)"
            className="animate-grid-dot-x"
            style={{ animationDelay: '1.8s' }}
          />

          {/* Glowing Dot 3 - Moving Top to Bottom */}
          <circle
            cx="30%"
            cy="40%"
            r="5"
            fill="#06b6d4"
            filter="url(#glow)"
            className="animate-grid-dot-y"
            style={{ animationDelay: '0.9s' }}
          />

          {/* Glowing Dot 4 - Moving Top to Bottom */}
          <circle
            cx="70%"
            cy="10%"
            r="5"
            fill="#6366f1"
            filter="url(#glow)"
            className="animate-grid-dot-y"
            style={{ animationDelay: '2.7s' }}
          />
        </svg>
      </div>

      <motion.div 
        style={{ y: y1, opacity }}
        className="mx-auto relative z-10 grid w-full max-w-[1120px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr]"
      >
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-600/10 px-3.5 py-1.5 text-[0.84rem] font-semibold dark:bg-indigo-500/15">
            <span
              className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.2)]"
              aria-hidden="true"
            />
            <span>{profile.availability}</span>
          </div>

          <h1 className="m-0 mb-[18px] text-[clamp(2.1rem,4.2vw,3.15rem)] leading-[1.16] font-bold tracking-[-0.025em]">
            Hi, I&apos;m{' '}
            <span className="bg-linear-to-br from-indigo-600 to-cyan-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-cyan-400">
              {profile.name}
            </span>
            .
            <br />
            {profile.headline}
          </h1>

          <p className="m-0 mb-[18px] max-w-[580px] text-[1.08rem] leading-relaxed text-slate-600 dark:text-gray-400">
            {profile.subheadline}
          </p>

          <div className="mb-7 inline-flex items-center gap-1.5 text-[0.9rem] text-slate-600 dark:text-gray-400">
            <MapPin size={16} aria-hidden="true" />
            <span>{profile.location}</span>
          </div>

          <div className="mb-7 flex flex-wrap gap-3">
            <a href="#projects" className="btn-3d-primary">
              View Projects
              <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn-3d-secondary">
              Contact Me
            </a>
          </div>

          <div className="flex items-center gap-3" aria-label="Social links">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="btn-3d-icon"
              aria-label="GitHub"
            >
              <GitHubIcon size={19} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-3d-icon"
              aria-label="LinkedIn"
            >
              <LinkedInIcon size={19} />
            </a>
            <a
              href={profile.socials.twitter}
              target="_blank"
              rel="noreferrer"
              className="btn-3d-icon"
              aria-label="X (Twitter)"
            >
              <XIcon size={19} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="btn-3d-icon"
              aria-label="Email"
            >
              <Mail size={19} />
            </a>
          </div>
        </motion.div>

        <motion.div 
          aria-hidden="true"
          style={{ y: y2 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0f1320] text-slate-200 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-white/8 bg-white/4 px-4 py-3">
              <div className="flex gap-[7px]">
                <span className="h-[11px] w-[11px] rounded-full bg-red-500" />
                <span className="h-[11px] w-[11px] rounded-full bg-amber-500" />
                <span className="h-[11px] w-[11px] rounded-full bg-emerald-500" />
              </div>
              <span className="font-mono text-[0.78rem] text-slate-400">
                developer.config.ts
              </span>
            </div>
            <pre className="m-0 overflow-x-auto p-5 font-mono text-[0.84rem] leading-[1.7]">
              <code>{`export const engineer = {
  name: "${profile.name}",
  role: "${profile.role}",
  stack: ["React", "TypeScript", "Node.js"],
  focus: [
    "Accessible UI Architecture",
    "High-Performance Web Apps",
    "Developer Experience",
  ],
  openToWork: true,
};`}</code>
            </pre>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

