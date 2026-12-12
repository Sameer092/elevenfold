/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pitch: {
          950: '#05130c',
          900: '#082014',
          800: '#0c2c1b',
          700: '#114023',
        },
        lime: {
          DEFAULT: '#c6ff3f',
          soft: '#e2ff8f',
          deep: '#9fe000',
        },
        chalk: '#f4f7f0',
        ash: '#8fa79a',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(198,255,63,0.45)',
        card: '0 24px 60px -20px rgba(0,0,0,0.7)',
      },
      backgroundImage: {
        'pitch-radial':
          'radial-gradient(120% 80% at 50% -10%, rgba(198,255,63,0.16), transparent 60%), radial-gradient(100% 100% at 50% 120%, rgba(17,64,35,0.9), #05130c 70%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'card-in': {
          '0%': { opacity: '0', transform: 'rotateY(-25deg) scale(0.9)' },
          '100%': { opacity: '1', transform: 'rotateY(0) scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-glow': {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(198,255,63,0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgba(198,255,63,0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both',
        'card-in': 'card-in 0.45s cubic-bezier(0.22,1,0.36,1) both',
        shimmer: 'shimmer 2.5s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-out infinite',
      },
    },
  },
  plugins: [],
}
