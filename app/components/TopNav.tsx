'use client';

import { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';

const links = [
  { label: 'Discover Jobs', href: '#discover' },
  { label: 'Match Me', href: '#match' },
  { label: 'Apply Smart', href: '#apply' },
  { label: 'Resources', href: '#resources' },
  { label: 'Stories', href: '#stories' }
];

export function TopNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 w-[95%] max-w-6xl rounded-full border border-white/10 bg-slate-900/70 px-5 py-3 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 text-lg font-semibold text-white">
            <span className="flex size-9 items-center justify-center rounded-full bg-brand-500/30 text-brand-100">RAI</span>
            Rojgar AI
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-200 md:flex">
            {links.map((link) => (
              <a key={link.label} href={link.href} className="transition hover:text-brand-200">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#"
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-brand-300/50 hover:bg-brand-500/10"
            >
              Sign In
            </a>
            <a
              href="#"
              className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-400"
            >
              Join Waitlist
            </a>
          </div>
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="md:hidden"
            aria-label="Toggle navigation"
          >
            {open ? <XMarkIcon className="size-6 text-white" /> : <Bars3Icon className="size-6 text-white" />}
          </button>
        </div>
        <div
          className={clsx(
            'md:hidden',
            open
              ? 'pointer-events-auto mt-4 max-h-[400px] opacity-100'
              : 'pointer-events-none max-h-0 opacity-0'
          )}
        >
          <div className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
            {links.map((link) => (
              <a key={link.label} href={link.href} className="rounded-2xl px-4 py-2 hover:bg-brand-500/20">
                {link.label}
              </a>
            ))}
            <a href="#" className="rounded-2xl border border-brand-400/30 bg-brand-500/20 px-4 py-2 text-center text-white">
              Join Waitlist
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
