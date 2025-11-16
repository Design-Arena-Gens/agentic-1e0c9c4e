'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { matchJobs } from '@/lib/jobs';
import type { CandidateProfile } from '@/lib/jobs';

const educationOptions = [
  'PhD',
  'Master of Science',
  'Master of Arts',
  'Bachelor of Technology',
  'Bachelor of Arts',
  'Diploma',
  'Higher Secondary'
];

const interestOptions = ['Administration', 'Defence', 'Healthcare', 'Education', 'Finance', 'Technology', 'Railways'];
const locationOptions = ['All India', 'Delhi', 'Mumbai', 'Bengaluru', 'Kolkata', 'Chennai', 'Lucknow'];

const defaultProfile: CandidateProfile = {
  highestEducation: 'Bachelor of Technology',
  age: 24,
  experienceYears: 2,
  interests: ['Technology', 'Administration'],
  preferredLocations: ['All India']
};

export function EligibilityMatcher() {
  const [profile, setProfile] = useState<CandidateProfile>(defaultProfile);

  const matches = useMemo(() => matchJobs(profile).slice(0, 4), [profile]);

  const toggleInterest = (interest: string) => {
    setProfile((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((item) => item !== interest)
        : [...prev.interests, interest]
    }));
  };

  const toggleLocation = (location: string) => {
    setProfile((prev) => ({
      ...prev,
      preferredLocations: prev.preferredLocations.includes(location)
        ? prev.preferredLocations.filter((item) => item !== location)
        : [...prev.preferredLocations, location]
    }));
  };

  return (
    <section className="section-container" id="match">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="glass-panel card-gradient rounded-[32px] p-8"
        >
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="badge">AI Eligibility Companion</span>
              <h2 className="section-title">Simulate your profile &amp; unlock matching jobs</h2>
              <p className="section-subtitle">
                Adjust your education, age, and interests to see how Rojgar AI recalculates your best-fit opportunities in
                real-time.
              </p>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-semibold uppercase tracking-wide text-slate-200">Highest Education</label>
              <select
                value={profile.highestEducation}
                onChange={(event) => setProfile((prev) => ({ ...prev, highestEducation: event.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-base text-white focus:border-brand-300 focus:outline-none"
              >
                {educationOptions.map((education) => (
                  <option key={education} value={education} className="text-slate-900">
                    {education}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-semibold uppercase tracking-wide text-slate-200">Age</label>
                <input
                  type="range"
                  min={18}
                  max={45}
                  value={profile.age}
                  onChange={(event) => setProfile((prev) => ({ ...prev, age: Number(event.target.value) }))}
                  className="w-full"
                />
                <p className="mt-2 text-sm text-slate-300">{profile.age} years</p>
              </div>
              <div>
                <label className="text-sm font-semibold uppercase tracking-wide text-slate-200">Experience</label>
                <input
                  type="range"
                  min={0}
                  max={15}
                  value={profile.experienceYears}
                  onChange={(event) => setProfile((prev) => ({ ...prev, experienceYears: Number(event.target.value) }))}
                  className="w-full"
                />
                <p className="mt-2 text-sm text-slate-300">{profile.experienceYears} years</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold uppercase tracking-wide text-slate-200">Interests</label>
              <div className="mt-3 flex flex-wrap gap-3">
                {interestOptions.map((interest) => {
                  const active = profile.interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      onClick={() => toggleInterest(interest)}
                      className={`rounded-full border px-4 py-2 text-sm transition ${
                        active
                          ? 'border-brand-400 bg-brand-500/30 text-brand-100 shadow-lg shadow-brand-500/20'
                          : 'border-white/10 bg-white/5 text-slate-200 hover:border-brand-300/40 hover:bg-brand-500/10'
                      }`}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold uppercase tracking-wide text-slate-200">Preferred Locations</label>
              <div className="mt-3 flex flex-wrap gap-3">
                {locationOptions.map((location) => {
                  const active = profile.preferredLocations.includes(location);
                  return (
                    <button
                      key={location}
                      onClick={() => toggleLocation(location)}
                      className={`rounded-full border px-4 py-2 text-sm transition ${
                        active
                          ? 'border-brand-400 bg-brand-500/30 text-brand-100 shadow-lg shadow-brand-500/20'
                          : 'border-white/10 bg-white/5 text-slate-200 hover:border-brand-300/40 hover:bg-brand-500/10'
                      }`}
                    >
                      {location}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="glass-panel relative overflow-hidden rounded-[32px] p-8"
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="relative z-10 space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">AI Recommendation Feed</h3>
                <p className="text-sm text-slate-300">Dynamic job matches refresh with every profile tweak.</p>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
                Confidence Score
              </div>
            </div>
            <div className="space-y-5">
              {matches.map(({ job, score }) => (
                <motion.div
                  key={job.id}
                  layout
                  className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:border-brand-300/50 hover:bg-brand-500/10"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-semibold text-white">{job.title}</h4>
                      <p className="text-sm text-slate-300">{job.department}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-semibold text-brand-200">{score}</p>
                      <p className="text-xs uppercase tracking-widest text-brand-100">Match</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-200">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{job.location}</span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Deadline: {new Date(job.deadline).toLocaleDateString('en-IN')}</span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{job.experienceLevel} level</span>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="rounded-2xl border border-brand-400/30 bg-brand-500/15 p-5 text-sm text-brand-50">
              Tip: Rojgar AI continuously monitors upcoming circulars from UPSC, SSC, RRB, Defence, PSU, and State bodies.
              Save your profile to get early alerts.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
