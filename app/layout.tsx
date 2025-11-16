import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';

const display = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-display' });
const body = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'Rojgar AI | Smart Government Job Discovery',
  description:
    'Rojgar AI helps aspirants discover government jobs, check eligibility, and follow guided application journeys with AI-powered insights.',
  icons: {
    icon: '/favicon.ico'
  },
  openGraph: {
    title: 'Rojgar AI',
    description:
      'Discover government jobs, match your profile, and get guided application workflows with Rojgar AI.',
    url: 'https://agentic-1e0c9c4e.vercel.app',
    siteName: 'Rojgar AI',
    locale: 'en_IN',
    type: 'website'
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-glow opacity-70 blur-3xl" />
        {children}
      </body>
    </html>
  );
}
