/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          deep: '#0a1f14',
          mid: '#163823',
          light: '#2c6a46',
        },
        eco: {
          green: '#4caf50',
          hover: '#43a047',
          accent: '#00bcd4',
        },
        beige: {
          soft: '#f8f9f5',
        },
        text: {
          dark: '#1a3a28',
          muted: '#5f756a',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'marquee-scroll': 'cs-marquee-scroll 30s linear infinite',
        'marquee-reverse': 'cs-marquee-scroll 35s linear infinite reverse',
        float: 'float 6s ease-in-out infinite',
        'scroll-bounce': 'scroll-bounce 2s ease-in-out infinite',
      },
      keyframes: {
        'cs-marquee-scroll': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'scroll-bounce': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(12px)' },
        },
      },
    },
  },
  plugins: [],
};
