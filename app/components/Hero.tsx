'use client';

import { motion } from 'framer-motion';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const featurePills = [
  'AI Eligibility Engine',
  'Real-time Notifications',
  'Trusted by Aspirants',
  'Guided Application Journeys'
];

export function Hero() {
  return (
    <section className="section-container pt-28 sm:pt-32 lg:pt-40">
      <div className="absolute inset-x-0 top-10 -z-10 flex justify-center">
        <div className="h-64 w-[80%] rounded-full bg-brand-500/20 blur-3xl" />
      </div>
      <div className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div className="space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="badge">Introducing Rojgar AI</span>
            <div className="flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-brand-200">
              <span className="size-1.5 rounded-full bg-brand-300" />
              <span>Made for Sarkari Aspirants</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.65 }}
            className="section-title leading-tight"
          >
            Get hired by the government faster with <span className="gradient-text">AI precision</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.65 }}
            className="max-w-xl text-base text-slate-300 sm:text-lg"
          >
            Rojgar AI decodes thousands of vacancies, eligibility rules, and deadlines to create the most personalized
            pathways for aspirants. Discover matching government jobs, receive step-by-step action plans, and stay ahead
            with an intelligent command center built for India&apos;s next generation of officers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.65 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#discover"
              className="pulse-ring flex items-center justify-center gap-3 rounded-full bg-brand-500 px-8 py-3 text-base font-semibold text-white shadow-floating transition hover:bg-brand-400"
            >
              <MagnifyingGlassIcon className="size-5" />
              Start Matching Jobs
            </a>
            <a
              href="#apply"
              className="group flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-3 text-base font-semibold text-white transition hover:border-brand-300/70 hover:bg-brand-500/10"
            >
              Explore Guided Journeys
              <span className="text-brand-300 transition group-hover:translate-x-1">→</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.65 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <div className="glass-panel card-gradient rounded-3xl p-6">
              <p className="text-4xl font-semibold text-brand-200">3,500+</p>
              <p className="mt-2 text-sm text-slate-300">Live verified government roles tracked weekly</p>
            </div>
            <div className="glass-panel card-gradient rounded-3xl p-6">
              <p className="text-4xl font-semibold text-brand-200">92%</p>
              <p className="mt-2 text-sm text-slate-300">Aspirants discover relevant positions within 30 minutes</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, rotate: -2, scale: 0.95 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8, type: 'spring' }}
          className="relative flex h-full items-center justify-center"
        >
          <div className="glass-panel relative w-full max-w-lg rounded-[32px] border-white/5 bg-slate-900/50 p-6 shadow-2xl">
            <div className="absolute -top-10 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-brand-500/30 blur-2xl" />
            <div className="space-y-5">
              {featurePills.map((pill, index) => (
                <motion.div
                  key={pill}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 shadow-lg"
                >
                  <div className="flex size-12 items-center justify-center rounded-full bg-brand-500/20 text-brand-200">
                    <span className="text-lg">{index + 1}</span>
                  </div>
                  <span className="text-sm font-medium text-slate-200">{pill}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl bg-brand-500/10 p-5 text-sm text-brand-100">
              "Rojgar AI brings clarity to a complex system. It saved me weeks of research and helped me crack SSC in my
              first attempt." — <span className="font-semibold">Anika Sharma</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
