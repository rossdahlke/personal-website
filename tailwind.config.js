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
        'uw-red': '#C5050C',
        'uw-dark-red': '#9B0000',
        'uw-gray': '#646569',
        'code-teal': '#0E7C7B',
        'code-teal-light': '#E6F5F5',
        'code-teal-dark': '#17BEBB',
      },
      fontFamily: {
        sans: ['var(--font-libre-franklin)', 'sans-serif'],
        serif: ['var(--font-source-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-jetbrains-mono)'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  future: {
    hoverOnlyWhenSupported: true,
  },
} 