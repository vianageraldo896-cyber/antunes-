/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0a0b0f',
          secondary: '#0f1117',
          card: '#13161e',
          elevated: '#1a1d28',
          hover: '#1f2330',
        },
        border: {
          subtle: '#1e2233',
          default: '#252a3a',
          accent: '#2d3450',
        },
        accent: {
          purple: '#7c6ff7',
          'purple-dim': '#5d56d4',
          'purple-glow': '#a99ff9',
          violet: '#9b87ff',
          lime: '#a3e635',
          'lime-dim': '#84cc16',
        },
        text: {
          primary: '#e8eaf0',
          secondary: '#8b91a8',
          muted: '#505570',
          accent: '#a99ff9',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-purple': '0 0 20px rgba(124, 111, 247, 0.25)',
        'glow-sm': '0 0 10px rgba(124, 111, 247, 0.15)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.6)',
      },
      animation: {
        'fade-up': 'fadeUp 0.4s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'shimmer': 'shimmer 1.8s infinite linear',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'grid-reveal': 'gridReveal 0.6s ease-out forwards',
        'spin-slow': 'spin 2s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 12px rgba(124,111,247,0.3)' },
          '50%': { boxShadow: '0 0 24px rgba(124,111,247,0.6)' },
        },
        gridReveal: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
