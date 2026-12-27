import type { ReactNode } from 'react';
import { Code2, Cpu, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { profile, skillGroups } from '../data/portfolioData';
import type { SkillCategory } from '../types/portfolio';

const categoryIcons: Record<SkillCategory, ReactNode> = {
  Frontend: <Code2 size={18} />,
  'Backend & Data': <Cpu size={18} />,
  'Tooling & Cloud': <Layers size={18} />,
};

export default function About() {
  return (
    <section id="about" className="py-16 md:py-[88px]">
      <div className="mx-auto w-full max-w-[1120px] px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="mb-2 inline-block text-[0.8rem] font-semibold tracking-[0.12em] text-indigo-600 uppercase dark:text-indigo-400">
            About Me
          </span>
          <h2 className="m-0 text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-bold tracking-[-0.025em]">
            Crafting clean code &amp; memorable interfaces
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-900/10 bg-white/90 p-7 shadow-[0_18px_40px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-white/10 dark:bg-[#121622]/85 dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          >
            {profile.about.map((paragraph, idx) => (
              <p key={idx} className="m-0 text-base leading-relaxed text-slate-600 dark:text-gray-400">
                {paragraph}
              </p>
            ))}

            <div className="mt-2 grid grid-cols-1 gap-3 border-t border-slate-900/10 pt-5 sm:grid-cols-3 sm:gap-4 dark:border-white/10">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-[1.75rem] font-bold tracking-[-0.025em]">
                    {stat.value}
                  </span>
                  <span className="text-[0.82rem] text-slate-600 dark:text-gray-400">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col gap-4"
          >
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-slate-900/10 bg-white/90 px-[22px] py-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-white/10 dark:bg-[#121622]/85 dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
              >
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="inline-flex text-indigo-600 dark:text-indigo-400">
                    {categoryIcons[group.category]}
                  </span>
                  <h3 className="m-0 text-base font-bold">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-full border border-slate-900/10 bg-slate-900/4 px-3 py-[5px] text-[0.82rem] font-medium dark:border-white/10 dark:bg-white/4"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
