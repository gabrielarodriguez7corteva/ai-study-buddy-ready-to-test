// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  // ADD THIS LINE
  darkMode: 'class',

  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // You can extend your theme here if needed
    },
  },
  plugins: [],
}