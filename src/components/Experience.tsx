import { Briefcase } from 'lucide-react';
import { motion } from 'motion/react';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-[88px]">
      <div className="mx-auto w-full max-w-[1120px] px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="mb-2 inline-block text-[0.8rem] font-semibold tracking-[0.12em] text-indigo-600 uppercase dark:text-indigo-400">
            Career Path
          </span>
          <h2 className="m-0 text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-bold tracking-[-0.025em]">
            Work Experience
          </h2>
        </motion.div>

        <div className="relative flex flex-col gap-[22px] pl-7 before:absolute before:top-3 before:bottom-3 before:left-[13px] before:w-0.5 before:bg-slate-900/10 dark:before:bg-white/10">
          {experiences.map((exp, index) => (
            <motion.div 
              key={`${exp.company}-${exp.period}`} 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              <div
                className="absolute top-[22px] -left-7 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-indigo-600 bg-white text-indigo-600 dark:border-indigo-400 dark:bg-[#121622] dark:text-indigo-400"
                aria-hidden="true"
              >
                <Briefcase size={15} />
              </div>

              <div className="rounded-2xl border border-slate-900/10 bg-white/90 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-white/10 dark:bg-[#121622]/85 dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                <div className="mb-2.5 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="m-0 text-[1.1rem] font-bold">{exp.role}</h3>
                    <p className="mt-0.5 mb-0 text-[0.94rem] font-semibold text-indigo-600 dark:text-indigo-400">
                      {exp.company}
                    </p>
                  </div>
                  <span className="rounded-full border border-slate-900/10 bg-slate-900/4 px-2.5 py-1 font-mono text-[0.82rem] text-slate-600 dark:border-white/10 dark:bg-white/4 dark:text-gray-400">
                    {exp.period}
                  </span>
                </div>
                <p className="m-0 mb-3.5 leading-relaxed text-slate-600 dark:text-gray-400">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full border border-slate-900/10 bg-slate-900/4 px-2.5 py-1 text-[0.78rem] font-medium dark:border-white/10 dark:bg-white/4"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
