'use client';

import { motion } from 'framer-motion';

const stories = [
  {
    name: 'Anika Sharma',
    role: 'SSC Sub-Inspector',
    location: 'Delhi',
    quote:
      'Rojgar AI created a clear preparation rhythm. The eligibility simulator helped me pivot to SSC at the right time.',
    avatar: 'AS'
  },
  {
    name: 'Vikram Patel',
    role: 'ISRO Scientist',
    location: 'Bengaluru',
    quote:
      'The platform translated complex notifications into actionable tasks. I focused on projects that boosted my ISRO match to 94%.',
    avatar: 'VP'
  },
  {
    name: 'Fatima Khan',
    role: 'IBPS Probationary Officer',
    location: 'Lucknow',
    quote:
      'Weekly sprints and interview simulations inside Rojgar AI made the entire process feel like having a personal mentor.',
    avatar: 'FK'
  }
];

export function SuccessStories() {
  return (
    <section className="section-container" id="stories">
      <div className="space-y-4 text-center">
        <span className="badge mx-auto">Aspirant Success</span>
        <h2 className="section-title">Powered by dreamers across India</h2>
        <p className="section-subtitle mx-auto">
          Thousands of applicants unlock structured clarity with Rojgar AI&apos;s guidance, boosting their confidence and
          interview readiness.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {stories.map((story, index) => (
          <motion.div
            key={story.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="glass-panel card-gradient flex flex-col justify-between rounded-[28px] p-7"
          >
            <p className="text-base text-slate-200">“{story.quote}”</p>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex size-12 items-center justify-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-100">
                {story.avatar}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{story.name}</p>
                <p className="text-xs uppercase tracking-wider text-brand-100">{story.role}</p>
                <p className="text-xs text-slate-400">{story.location}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
