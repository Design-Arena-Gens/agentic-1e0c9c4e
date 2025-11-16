import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif']
      },
      colors: {
        brand: {
          50: '#f2f8ff',
          100: '#e0efff',
          200: '#b7dcff',
          300: '#82c0ff',
          400: '#42a3ff',
          500: '#0e7aff',
          600: '#045ee0',
          700: '#0247b4',
          800: '#01378f',
          900: '#012c72'
        },
        accent: '#ffb347'
      },
      boxShadow: {
        floating: '0 40px 80px -32px rgba(14, 122, 255, 0.35)'
      },
      backgroundImage: {
        'grid-glow': 'radial-gradient(circle at 20% 20%, rgba(66,163,255,0.25), transparent 60%), radial-gradient(circle at 80% 30%, rgba(255,179,71,0.25), transparent 55%)'
      }
    }
  },
  plugins: []
};

export default config;
