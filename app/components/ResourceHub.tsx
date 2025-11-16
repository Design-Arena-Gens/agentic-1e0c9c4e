'use client';

import { motion } from 'framer-motion';
import { DocumentArrowDownIcon, VideoCameraIcon, ClockIcon } from '@heroicons/react/24/outline';

const resources = [
  {
    title: 'Weekly Bulletin: Upcoming Notifications',
    description:
      'Fresh circulars across UPSC, SSC, RRB, Defence, and State commissions curated with eligibility highlights and last dates.',
    icon: ClockIcon,
    action: 'Download PDF',
    color: 'from-brand-500/40 to-brand-500/10'
  },
  {
    title: 'Masterclass: Structuring a Sarkari Resume',
    description:
      'A 45-minute expert video on formatting ATS-friendly resumes, including templates for PSU and Central roles.',
    icon: VideoCameraIcon,
    action: 'Watch Now',
    color: 'from-amber-400/40 to-amber-400/10'
  },
  {
    title: 'Document Vault Checklist',
    description:
      'Interactive tracker for caste, domicile, NOC, and educational documents with reminders for validity renewals.',
    icon: DocumentArrowDownIcon,
    action: 'Open Checklist',
    color: 'from-emerald-400/40 to-emerald-400/10'
  }
];

export function ResourceHub() {
  return (
    <section className="section-container" id="resources">
      <div className="rounded-[40px] border border-white/10 bg-slate-900/50 p-10 shadow-2xl">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="space-y-5">
            <span className="badge">Preparation Vault</span>
            <h2 className="section-title">Master resources curated by civil servants</h2>
            <p className="section-subtitle">
              Access premium study material, mock interview rooms, and document vaults engineered to keep aspirants ready
              for every round.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Live mentorship pods</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Bilingual content</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Daily micro tasks</span>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {resources.map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-br ${resource.color} p-6 shadow-lg`}
              >
                <div>
                  <resource.icon className="size-6 text-brand-100" />
                  <h3 className="mt-4 text-lg font-semibold text-white">{resource.title}</h3>
                  <p className="mt-2 text-sm text-slate-200">{resource.description}</p>
                </div>
                <button className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-200 transition hover:text-brand-100">
                  {resource.action}
                  <span>→</span>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
