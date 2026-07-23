/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      colors: {
        background: {
          primary: 'var(--background-primary)',
          secondary: 'var(--background-secondary)',
          card: 'var(--background-card)',
          'card-hover': 'var(--background-card-hover)',
        },
        brand: {
          primary: 'var(--primary-blue)',
          secondary: 'var(--secondary-blue)',
          light: 'var(--light-blue)',
        },
        accent: {
          cyan: 'var(--cyan-accent)',
          purple: 'var(--purple-accent)',
          green: 'var(--green-accent)',
          orange: 'var(--orange-accent)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        border: {
          primary: 'var(--border-primary)',
          highlight: 'var(--border-highlight)',
        }
      },
      boxShadow: {
        'blue-glow': 'var(--shadow-blue)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'card-gradient': 'linear-gradient(145deg, rgba(15, 28, 48, 0.96), rgba(7, 17, 32, 0.96))',
        'card-gradient-light': 'rgba(255, 255, 255, 0.92)',
        'text-gradient': 'linear-gradient(90deg, #1f75ff, #4da3ff)',
      }
    },
  },
  plugins: [],
}
