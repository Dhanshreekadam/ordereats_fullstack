/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E11D48', // Rose 600
          hover: '#BE123C',   // Rose 700
          light: '#FDA4AF',   // Rose 300
        },
        secondary: '#0F172A', // Slate 900
        background: '#F8FAFC', // Slate 50
        surface: '#FFFFFF',
        text: {
          main: '#1E293B',    // Slate 800
          muted: '#64748B',   // Slate 500
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'premium': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      }
    },
  },
  plugins: [],
}
