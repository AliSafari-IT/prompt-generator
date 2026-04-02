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
        accent: {
          DEFAULT: '#c95f31',
          dark: '#8f3d19',
          soft: 'rgba(201, 95, 49, 0.12)',
        },
        muted: '#5e584f',
        line: 'rgba(46, 35, 20, 0.12)',
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'sans-serif'],
        serif: ['Georgia', '"Times New Roman"', 'serif'],
        mono: ['Consolas', '"Courier New"', 'monospace'],
      },
      borderRadius: {
        'xl': '18px',
        '2xl': '22px',
        '3xl': '28px',
      },
      boxShadow: {
        'soft': '0 20px 60px rgba(97, 65, 39, 0.12)',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
