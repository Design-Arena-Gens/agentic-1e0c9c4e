import { EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="section-container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <p className="text-lg font-semibold text-white">Rojgar AI</p>
            <p className="text-sm text-slate-300">
              Smart government job discovery and AI-powered eligibility tracking built for ambitious public service
              aspirants.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-100">Contact</p>
            <div className="mt-3 space-y-2 text-sm text-slate-200">
              <p className="flex items-center gap-2"><PhoneIcon className="size-4 text-brand-200" /> +91-7255947629</p>
              <p className="flex items-center gap-2"><EnvelopeIcon className="size-4 text-brand-200" /> theutkrishti@gmail.com</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-100">HQ</p>
            <p className="mt-3 text-sm text-slate-200">
              Operating across India with digital-first mentorship pods across 23 states.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-100">Newsletter</p>
            <form className="mt-3 space-y-3">
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-400 focus:border-brand-300 focus:outline-none"
              />
              <button className="w-full rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-400">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Rojgar AI. Crafted for aspiring public servants.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
