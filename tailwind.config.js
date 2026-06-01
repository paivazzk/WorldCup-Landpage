module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        amarelo: '#FFD700',
        verde: '#006600',
        dark: '#0a0a0a',
        'dark-card': '#111111',
        'dark-border': '#1e1e1e',
      },
      fontFamily: {
        barlow: ['Barlow Condensed', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
