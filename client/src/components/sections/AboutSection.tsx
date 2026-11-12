import { motion } from 'framer-motion';
import { GraduationCap, Layers, Terminal } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolioData';
import { Card, SectionHeading } from '../common';

const highlightIcons = [GraduationCap, Layers, Terminal];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Developing Full-Stack Foundations"
          description="Computer Science student focused on clean architecture, type-safe code, and practical web engineering."
        />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <Card variant="glass" padding="lg" className="relative overflow-hidden">
              <div
                aria-hidden="true"
                className="bg-brand-gradient absolute inset-x-0 top-0 h-1"
              />
              <div className="flex items-center gap-4">
                <div className="bg-brand-gradient flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-md shadow-indigo-500/25">
                  {PORTFOLIO_PROFILE.initials}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {PORTFOLIO_PROFILE.name}
                  </h3>
                  <p className="text-sm text-indigo-700 dark:text-indigo-300">
                    {PORTFOLIO_PROFILE.role}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {PORTFOLIO_PROFILE.highlights.map((item, idx) => {
                  const Icon = highlightIcons[idx] ?? Terminal;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-slate-800/80 dark:bg-slate-950/50"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <Card variant="glass" padding="lg" className="space-y-5">
              {PORTFOLIO_PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  {paragraph}
                </p>
              ))}
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

