'use client';

import { motion } from 'framer-motion';

export function CallToAction() {
  return (
    <section className="section-container">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="glass-panel relative overflow-hidden rounded-[40px] p-10"
      >
        <div className="absolute left-4 top-4 size-40 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute bottom-6 right-10 size-32 rounded-full bg-amber-400/20 blur-2xl" />
        <div className="relative z-10">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <span className="badge">Join Rojgar AI</span>
              <h2 className="section-title">Be interview-ready before the notification drops</h2>
              <p className="section-subtitle">
                Secure your personalised Rojgar HQ with AI eligibility tracking, curated resources, and an accountability
                squad dedicated to your public service dream.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#"
                  className="flex items-center justify-center rounded-full bg-brand-500 px-8 py-3 text-base font-semibold text-white shadow-floating transition hover:bg-brand-400"
                >
                  Create Free Account
                </a>
                <a
                  href="mailto:theutkrishti@gmail.com"
                  className="flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-3 text-base font-semibold text-white transition hover:border-brand-300/60 hover:bg-brand-500/10"
                >
                  Talk to Admissions →
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold text-white">Owner Information</h3>
              <p className="mt-3 text-sm text-slate-300">All communications and partnerships are handled directly by:</p>
              <div className="mt-5 space-y-2 text-sm text-slate-200">
                <p><span className="font-semibold text-brand-200">Product Name:</span> Rojgar AI</p>
                <p><span className="font-semibold text-brand-200">CEO &amp; Founder:</span> Ravi Kr. Singh</p>
                <p><span className="font-semibold text-brand-200">Mobile:</span> +91-7255947629</p>
                <p><span className="font-semibold text-brand-200">Email:</span> theutkrishti@gmail.com</p>
              </div>
              <div className="mt-6 rounded-2xl border border-brand-400/20 bg-brand-500/10 p-4 text-xs text-brand-50">
                Rojgar AI is committed to providing equitable access to government career guidance across Bharat.
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
