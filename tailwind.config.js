/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-void': '#050706',
        'bg-deep': '#0a0e0c',
        'bg-surface': '#111613',
        'bg-elevated': '#17201b',
        'bg-subtle': '#222e27',
        'neon-cyan': '#10b981',
        'neon-magenta': '#f97316',
        'neon-amber': '#f59e0b',
        'text-primary': '#f0fdf4',
        'text-secondary': '#cbd5e1',
        'text-muted': '#64748b',
      },
      fontFamily: {
        heading: ['Space Grotesk', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        lg2: '24px',
        md2: '16px',
        sm2: '10px',
      },
    },
  },
  plugins: [],
}
