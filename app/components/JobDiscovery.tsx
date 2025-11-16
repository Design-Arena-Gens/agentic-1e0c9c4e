'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FunnelIcon, MapPinIcon, BanknotesIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { jobs as jobDataset, jobCategories, filterJobs, type ExperienceLevel, type Job } from '@/lib/jobs';

const experienceFilters: { label: string; value?: ExperienceLevel }[] = [
  { label: 'All Levels' },
  { label: 'Entry Level', value: 'Entry' },
  { label: 'Mid Level', value: 'Mid' },
  { label: 'Senior Level', value: 'Senior' }
];

export function JobDiscovery() {
  const [category, setCategory] = useState<string>('All');
  const [experience, setExperience] = useState<ExperienceLevel | undefined>();

  const filteredJobs = useMemo(() => {
    if (category === 'All' && !experience) {
      return jobDataset;
    }
    return filterJobs(category === 'All' ? undefined : (category as Job['category']), experience);
  }, [category, experience]);

  return (
    <section id="discover" className="section-container">
      <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/40 p-10 shadow-2xl">
        <div className="grid-overlay absolute inset-0" />
        <div className="relative z-10 space-y-12">
          <div className="max-w-2xl space-y-4">
            <span className="badge">Intelligent Discovery</span>
            <h2 className="section-title">Spot the right government job in seconds</h2>
            <p className="section-subtitle">
              Filter roles by category, experience level, and benefits. Every listing is curated with eligibility notes,
              compensation highlights, and next steps.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setCategory('All')}
              className={clsx(
                'rounded-full border px-4 py-2 text-sm font-medium transition',
                category === 'All'
                  ? 'border-brand-400 bg-brand-400/20 text-brand-100 shadow-lg shadow-brand-500/30'
                  : 'border-white/10 bg-white/5 text-slate-200 hover:border-brand-300/40 hover:bg-brand-500/10'
              )}
            >
              All Streams
            </button>
            {jobCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={clsx(
                  'rounded-full border px-4 py-2 text-sm font-medium transition',
                  category === cat
                    ? 'border-brand-400 bg-brand-400/20 text-brand-100 shadow-lg shadow-brand-500/30'
                    : 'border-white/10 bg-white/5 text-slate-200 hover:border-brand-300/40 hover:bg-brand-500/10'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {experienceFilters.map((item) => (
              <button
                key={item.label}
                onClick={() => setExperience(item.value)}
                className={clsx(
                  'rounded-full border px-4 py-2 text-xs uppercase tracking-wider text-slate-200 transition',
                  experience === item.value
                    ? 'border-brand-300 bg-brand-400/20 text-brand-100 shadow shadow-brand-500/20'
                    : 'border-white/10 bg-white/5 hover:border-brand-300/40 hover:bg-brand-500/10'
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <AnimatePresence>
              {filteredJobs.map((job) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.35 }}
                  className="group glass-panel card-gradient relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6"
                >
                  {job.isFeatured && (
                    <span className="absolute right-6 top-6 rounded-full border border-amber-300/40 bg-amber-200/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-200">
                      Featured
                    </span>
                  )}
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3 text-sm text-brand-200">
                        <FunnelIcon className="size-4" />
                        {job.department}
                      </div>
                      <h3 className="text-2xl font-semibold text-white">{job.title}</h3>
                      <p className="text-sm text-slate-300">{job.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs text-slate-200">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                        <MapPinIcon className="size-4 text-brand-200" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                        <BanknotesIcon className="size-4 text-brand-200" />
                        {job.salary}
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                        Deadline: {new Date(job.deadline).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                        Experience: {job.experienceLevel}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {job.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1 text-brand-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm text-slate-200">
                    <span>Age Limit: {job.ageLimit}</span>
                    <button className="text-brand-200 transition hover:text-brand-100">View Roadmap →</button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
