/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,ts,tsx,vue}'
  ],
  theme: {
    extend: {
      colors: {
        'salon-deep': '#1a0a0a',      // Deep Espresso
        'salon-gold': '#c9a96e',       // Warm Gold
        'salon-cream': '#f5f0e8',      // Cream
        'salon-white': '#ffffff'       // White
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif']
      },
      spacing: {
        '128': '32rem',
        '144': '36rem'
      }
    }
  },
  plugins: []
};
