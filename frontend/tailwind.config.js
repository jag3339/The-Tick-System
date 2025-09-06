/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Crown Eclipse themed colors
        eclipse: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
        tier: {
          ember: '#ef4444',      // Red
          oathbound: '#f97316',  // Orange
          vowguard: '#eab308',   // Yellow
          ascendant: '#22c55e',  // Green
          disciple: '#3b82f6',   // Blue
          great_one: '#8b5cf6'   // Purple
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace']
      }
    },
  },
  plugins: [],
}