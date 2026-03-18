/** @type {import('tailwindcss').Config} */

module.exports = {
    darkMode: 'class',
    content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,css,module.css}",
    "./mdx-components.tsx"
    ],
  theme: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
