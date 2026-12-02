import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',
        'on-primary': '#ffffff',
        'primary-hover': '#1d4ed8',
        secondary: '#10b981',
        success: '#10b981',
        'emerald-soft': '#d1fae5',
        'on-emerald-soft': '#065f46',
        'soft-sky': '#e0f2fe',
        'on-soft-sky': '#0369a1',
        lavender: '#ede9fe',
        'on-lavender': '#5b21b6',
        'warm-sand': '#fef3c7',
        'on-warm-sand': '#92400e',
        error: '#dc2626',
        'error-soft': '#fee2e2',
        'on-error': '#ffffff',
        surface: '#ffffff',
        background: '#ffffff',
        'surface-dim': '#f8fafc',
        'surface-container': '#f1f5f9',
        border: '#e2e8f0',
        outline: '#e2e8f0',
        neutral: '#0f172a',
        'text-secondary': '#475569',
        'text-muted': '#64748b',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: { xl: '12px' },
      spacing: { unit: '8px', xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px' },
      transitionDuration: { fast: '150ms', standard: '250ms' },
      transitionTimingFunction: { fast: 'ease-out', standard: 'ease-in-out' },
    },
  },
  plugins: [],
};

export default config;