/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js,jsx,ts,tsx}'],
  theme: {
    fontFamily: {
      sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
    },
    extend: {
      // Warm paper and ink. No accent colour on purpose: emphasis comes from
      // weight, size and position, not hue. Values live in index.css as RGB
      // channels so dark mode can swap them in one place.
      colors: {
        paper: 'rgb(var(--paper) / <alpha-value>)',
        sunk: 'rgb(var(--sunk) / <alpha-value>)',
        rule: 'rgb(var(--rule) / <alpha-value>)',
        // Section dividers and form lines: a step darker than row rules so
        // the page's structure reads before its contents.
        hair: 'rgb(var(--hair) / <alpha-value>)',
        faint: 'rgb(var(--faint) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
      },
      fontSize: {
        // A short, deliberate scale instead of Tailwind's full ramp.
        meta: ['0.8125rem', { lineHeight: '1.25rem' }],
        body: ['0.96875rem', { lineHeight: '1.6rem' }],
        lede: ['1.375rem', { lineHeight: '2rem', letterSpacing: '-0.01em' }],
        title: [
          '1.75rem',
          { lineHeight: '2.25rem', letterSpacing: '-0.015em' },
        ],
        // The home page's opening sentence only.
        display: [
          '2.375rem',
          { lineHeight: '2.875rem', letterSpacing: '-0.022em' },
        ],
      },
      maxWidth: {
        page: '68rem',
        measure: '38rem',
      },
    },
  },
  plugins: [],
};
