/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0d1117',
          secondary: '#161b22',
          tertiary: '#1c2333',
          card: '#151b26',
          hover: '#1a2234',
          elevated: '#1e2738',
        },
        accent: {
          green: '#00d26a',
          'green-dim': '#0a3d22',
          'green-mid': '#00b35a',
          red: '#ff4757',
          'red-dim': '#3d0a14',
          gold: '#fbbf24',
          'gold-dim': '#3d2e0a',
          blue: '#3b82f6',
          purple: '#a855f7',
        },
        border: {
          primary: '#21262d',
          secondary: '#30363d',
          bright: '#3d444d',
        },
        text: {
          primary: '#e6edf3',
          secondary: '#8b949e',
          muted: '#6e7681',
          bright: '#ffffff',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Sora', 'DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'DM Mono', 'monospace'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.3), 0 4px 16px rgba(0,0,0,0.2)',
        'card-hover': '0 4px 24px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,210,106,0.1)',
        'glow-green': '0 0 20px rgba(0,210,106,0.15)',
        'glow-red': '0 0 20px rgba(255,71,87,0.15)',
        'panel': '0 8px 32px rgba(0,0,0,0.4)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        'pulse-live': 'pulseLive 2s infinite',
        'countdown': 'countdown 1s linear',
        'shimmer': 'shimmer 2s infinite linear',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(16px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        pulseLive: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(0,210,106,0.5)' },
          '50%': { boxShadow: '0 0 0 6px rgba(0,210,106,0)' },
        },
        countdown: { '0%': { width: '100%' }, '100%': { width: '0%' } },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
