import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          void: '#050403',
          base: '#0A0908',
          canvas: '#0F0D0B',
          surface: '#161412',
          elevated: '#1E1B18',
          overlay: '#282422',
          muted: '#332F2C',
        },
        ember: {
          DEFAULT: '#C94E28',
          bright: '#E0653A',
          glow: '#F07848',
          deep: '#9E3A1C',
          muted: 'rgba(201, 78, 40, 0.12)',
          border: 'rgba(201, 78, 40, 0.28)',
        },
        saffron: {
          DEFAULT: '#C9A45C',
          light: '#DFC18A',
          deep: '#A8843E',
          muted: 'rgba(201, 164, 92, 0.12)',
        },
        cream: {
          50: '#FDFBF7',
          100: '#FAF7F2',
          200: '#E8E4DD',
          300: '#C4BEB5',
          400: '#9A948A',
          500: '#736D64',
          600: '#524E47',
        },
        // Legacy aliases
        bg: '#0A0908',
        surface: '#161412',
        elevated: '#1E1B18',
        brand: '#C94E28',
        'text-primary': '#FAF7F2',
        'text-secondary': '#9A948A',
        'text-muted': '#736D64',
        'text-subtle': '#524E47',
        border: 'rgba(250, 247, 242, 0.08)',
        'border-strong': 'rgba(250, 247, 242, 0.14)',
        success: '#4A9B75',
        warning: '#C4A035',
        danger: '#C4453A',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      fontSize: {
        micro: ['11px', { lineHeight: '14px', letterSpacing: '0.06em' }],
        caption: ['13px', { lineHeight: '18px' }],
        callout: ['14px', { lineHeight: '20px' }],
        body: ['15px', { lineHeight: '22px' }],
        'body-lg': ['17px', { lineHeight: '26px' }],
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        '2xl': '24px',
        '3xl': '32px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(5, 4, 3, 0.24), 0 1px 3px rgba(5, 4, 3, 0.12)',
        md: '0 4px 12px rgba(5, 4, 3, 0.28), 0 2px 4px rgba(5, 4, 3, 0.16)',
        ember: '0 4px 24px rgba(201, 78, 40, 0.28), 0 1px 3px rgba(5, 4, 3, 0.20)',
        'ember-lg': '0 8px 40px rgba(201, 78, 40, 0.32), 0 2px 8px rgba(5, 4, 3, 0.24)',
        inner: 'inset 0 1px 0 rgba(250, 247, 242, 0.06)',
      },
      transitionTimingFunction: {
        emphasis: 'cubic-bezier(0.2, 0, 0, 1)',
        enter: 'cubic-bezier(0, 0, 0.2, 1)',
      },
      animation: {
        enter: 'bbEnter 280ms cubic-bezier(0, 0, 0.2, 1) both',
        'fade-in': 'bbFade 180ms ease both',
        'slide-up': 'bbSlideUp 280ms cubic-bezier(0, 0, 0.2, 1) both',
        'scale-in': 'bbScaleIn 280ms cubic-bezier(0.2, 0, 0, 1) both',
        'pulse-ember': 'bbPulseEmber 2.5s ease-in-out infinite',
      },
      keyframes: {
        bbEnter: { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        bbFade: { from: { opacity: '0' }, to: { opacity: '1' } },
        bbSlideUp: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        bbScaleIn: { from: { opacity: '0', transform: 'scale(0.96)' }, to: { opacity: '1', transform: 'scale(1)' } },
        bbPulseEmber: { '0%,100%': { boxShadow: '0 0 0 0 rgba(201, 78, 40, 0.4)' }, '50%': { boxShadow: '0 0 0 6px rgba(201, 78, 40, 0)' } },
      },
    },
  },
  plugins: [],
};

export default config;
