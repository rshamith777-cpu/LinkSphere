/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#05060b',
          card: 'rgba(11, 14, 26, 0.75)',
          border: 'rgba(0, 242, 254, 0.15)',
          cyan: '#00f2fe',
          magenta: '#bd00ff',
          dark: '#0b0e1a',
          lightCyan: 'rgba(0, 242, 254, 0.1)',
          lightMagenta: 'rgba(189, 0, 255, 0.1)',
        }
      },
      fontFamily: {
        cyber: ['Orbitron', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 15px rgba(0, 242, 254, 0.25)',
        magenta: '0 0 15px rgba(189, 0, 255, 0.25)',
      }
    },
  },
  plugins: [],
}
