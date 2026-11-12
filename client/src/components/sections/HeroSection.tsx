import { motion } from 'framer-motion';
import { ArrowDown, Code2, Github, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolioData';
import { Badge } from '../common';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16"
    >
      {/* Purple / Indigo Gradient Background Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl dark:bg-indigo-600/25" />
        <div className="absolute top-1/3 right-[-8rem] h-[26rem] w-[26rem] rounded-full bg-purple-600/15 blur-3xl dark:bg-purple-600/20" />
        <div className="absolute bottom-[-6rem] left-[-6rem] h-[22rem] w-[22rem] rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-500/15" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex justify-center"
          >
            <Badge variant="primary" size="md" dot>
              {PORTFOLIO_PROFILE.education}
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-slate-50"
          >
            Hi, I&apos;m{' '}
            <span className="text-brand-gradient">{PORTFOLIO_PROFILE.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: 'easeOut' }}
            className="mt-4 text-lg font-medium text-indigo-700 sm:text-xl dark:text-indigo-300"
          >
            {PORTFOLIO_PROFILE.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: 'easeOut' }}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
          >
            {PORTFOLIO_PROFILE.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: 'easeOut' }}
            className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
          >
            <a
              href="#projects"
              className="bg-brand-gradient inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl px-6 text-sm font-medium text-white shadow-md shadow-indigo-500/25 transition-all duration-200 hover:brightness-110 hover:shadow-lg hover:shadow-indigo-500/35 sm:w-auto"
            >
              <Code2 className="h-4.5 w-4.5" aria-hidden="true" />
              <span>View Projects</span>
            </a>

            <a
              href="#contact"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 text-sm font-medium text-slate-800 backdrop-blur-sm transition-all duration-200 hover:border-indigo-500 hover:text-indigo-600 sm:w-auto dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
            >
              <Mail className="h-4.5 w-4.5" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            className="mt-8 flex items-center justify-center gap-4"
          >
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-indigo-300"
            >
              <Github className="h-4.5 w-4.5" aria-hidden="true" />
              <span>github.com/zeaman765-design</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-12 hidden justify-center sm:flex"
          >
            <a
              href="#about"
              aria-label="Scroll to About section"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
            >
              <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

