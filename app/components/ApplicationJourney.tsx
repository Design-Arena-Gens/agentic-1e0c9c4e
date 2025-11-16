'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { jobs } from '@/lib/jobs';

const journeyJobs = jobs.slice(0, 4);

export function ApplicationJourney() {
  const [selectedJobId, setSelectedJobId] = useState(journeyJobs[0]?.id ?? '');
  const selectedJob = journeyJobs.find((job) => job.id === selectedJobId) ?? journeyJobs[0];

  return (
    <section id="apply" className="section-container">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <span className="badge">Guided Application Blueprint</span>
          <h2 className="section-title">Follow every step with confidence</h2>
          <p className="section-subtitle">
            Rojgar AI breaks down complex application processes into bite-sized action cards with alerts, required
            documents, and success milestones.
          </p>

          <div className="space-y-4">
            {journeyJobs.map((job) => {
              const isActive = job.id === selectedJobId;
              return (
                <button
                  key={job.id}
                  onClick={() => setSelectedJobId(job.id)}
                  className={`w-full rounded-3xl border px-5 py-4 text-left transition ${
                    isActive
                      ? 'border-brand-400 bg-brand-500/20 text-brand-50 shadow-lg shadow-brand-500/20'
                      : 'border-white/10 bg-white/5 text-slate-200 hover:border-brand-300/40 hover:bg-brand-500/10'
                  }`}
                >
                  <p className="text-sm uppercase tracking-wide text-brand-100">{job.category}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{job.title}</p>
                  <p className="mt-1 text-sm text-slate-300">Deadline: {new Date(job.deadline).toLocaleDateString('en-IN')}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="glass-panel card-gradient relative overflow-hidden rounded-[32px] p-10">
          <div className="absolute -top-16 -right-10 h-48 w-48 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="relative z-10">
            <h3 className="text-2xl font-semibold text-white">{selectedJob.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{selectedJob.department}</p>
            <div className="mt-6 grid gap-4">
              <AnimatePresence>
                {selectedJob.steps.map((step, index) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-5"
                  >
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-brand-500/20 text-lg font-semibold text-brand-100">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-brand-100">Stage {index + 1}</p>
                      <p className="mt-1 text-base text-slate-100">{step}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div className="mt-8 rounded-3xl border border-brand-400/30 bg-brand-500/15 p-6 text-sm text-brand-50">
              Rojgar AI auto-generates personalised checklists, reminders, and document vaults. Sync your calendar to never
              miss a notification from UPSC, SSC, RRB, and more.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
