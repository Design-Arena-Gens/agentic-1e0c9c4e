import { BoltIcon, HeartIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

const highlights = [
  {
    title: 'Eligibility engine trained on 12,000+ circulars',
    description: 'Instantly assess if you qualify with auto-calculated age relaxation, reservation quotas, and education requirements.',
    icon: BoltIcon
  },
  {
    title: 'Mentorship pods with serving officers',
    description: 'Live rooms where aspirants interact with UPSC toppers, banking coaches, and defence mentors for strategic guidance.',
    icon: HeartIcon
  },
  {
    title: 'Compliance-grade security',
    description: 'Encrypted document vault and OTP-secured access so your certificates and scorecards stay protected.',
    icon: ShieldCheckIcon
  }
];

export function Highlights() {
  return (
    <section className="section-container">
      <div className="grid gap-6 md:grid-cols-3">
        {highlights.map((highlight) => (
          <div
            key={highlight.title}
            className="glass-panel card-gradient h-full rounded-[28px] border border-white/10 bg-white/5 p-7"
          >
            <highlight.icon className="size-6 text-brand-100" />
            <h3 className="mt-4 text-lg font-semibold text-white">{highlight.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{highlight.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
