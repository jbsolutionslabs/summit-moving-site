import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14181f',
        slate: '#2c3440',
        shell: '#f5efe6',
        mist: '#e7e1d7',
        accent: '#d39b47',
        accentSoft: '#e0b56f',
      },
      boxShadow: {
        soft: '0 20px 40px -24px rgba(15, 23, 42, 0.45)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at 20% 20%, rgba(211, 155, 71, 0.26), transparent 45%), radial-gradient(circle at 80% 0%, rgba(255, 255, 255, 0.18), transparent 36%)',
        grid: 'linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        fadeUp: 'fadeUp 700ms ease-out both',
      },
    },
  },
  plugins: [],
} satisfies Config
