import { motion } from 'framer-motion';
import { Layout, Server, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../../data/portfolioData';
import { Badge, Card, SectionHeading } from '../common';

const groupIcons: Record<string, typeof Layout> = {
  frontend: Layout,
  backend: Server,
  workflow: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-y border-slate-200/70 bg-slate-100/60 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills & Technologies"
          title="Core Technical Stack"
          description="Technologies I actively build with across frontend interfaces, backend APIs, and database design."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = groupIcons[group.id] ?? Layout;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex"
              >
                <Card variant="glass" padding="md" interactive className="flex w-full flex-col">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      {group.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {group.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 pt-2">
                    {group.skills.map((skill) => (
                      <Badge key={skill} variant="default" size="md">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

