/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#f5f3ef',
          light: '#faf9f6',
        },
        sage: {
          light: '#e8ebe6',
          DEFAULT: '#c5cfc4',
          dark: '#9caa96',
          header: '#8b9a82',
        },
        olive: {
          light: '#b5bda8',
          DEFAULT: '#8b9478',
          dark: '#6b7359',
        },
        // Dark healthcare theme
        dark: {
          bg: '#0f172a',
          surface: '#1e293b',
          card: '#334155',
          border: 'rgba(148, 163, 184, 0.2)',
        },
        accent: {
          teal: '#0d9488',
          'teal-glow': 'rgba(13, 148, 136, 0.35)',
          emerald: '#059669',
        },
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.06)',
        'dropdown': '0 4px 12px rgba(0, 0, 0, 0.1)',
        'dark-soft': '0 4px 20px rgba(0, 0, 0, 0.25)',
        'dark-glow': '0 0 0 2px rgba(13, 148, 136, 0.35)',
        'focus-glow': '0 0 0 3px rgba(13, 148, 136, 0.25)',
        /* Soft elevation / shadow-box (no hard outlines) */
        'float': '0 4px 24px rgba(0, 0, 0, 0.18), 0 2px 8px rgba(0, 0, 0, 0.08)',
        'float-lg': '0 8px 40px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(0, 0, 0, 0.1)',
        'bubble': '0 2px 12px rgba(0, 0, 0, 0.12), 0 1px 4px rgba(0, 0, 0, 0.06)',
        'bubble-user': '0 3px 16px rgba(0, 0, 0, 0.14), 0 1px 6px rgba(0, 0, 0, 0.08)',
        'input-soft': '0 2px 10px rgba(0, 0, 0, 0.1), 0 1px 4px rgba(0, 0, 0, 0.05)',
        'dropdown-soft': '0 8px 32px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
}
