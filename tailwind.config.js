/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#0F2921', // brand-forest (deep green-charcoal)
        'primary-green': '#2E7D5C', // brand-pine (muted corporate green)
        'bg-primary': '#FFFFFF',
        'bg-secondary': '#F8FAF9', // soft corporate off-white/gray-green
        'bg-tertiary': '#F0F4F2', // subtle gray-green shade
        'text-primary': '#0F172A', // slate-black
        'text-secondary': '#334155', // slate-gray
        'text-muted': '#64748B', // muted slate
        'glass-border': 'rgba(15, 41, 33, 0.08)',
        'glass-bg': '#FFFFFF',
        'glass-hover': '#FFFFFF',
      },
      fontFamily: {
        heading: ['Inter', 'sans-serif'], // editorial sans-serif
        body: ['Inter', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '25': '6.25rem',
        '30': '7.5rem',
        '35': '8.75rem',
      },
      borderRadius: {
        '2xl': '12px',
        '3xl': '16px',
      },
      boxShadow: {
        'glass': '0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)',
        'glow-blue': '0 0 0 1px rgba(15,41,33,0.05)',
        'glow-green': '0 0 0 1px rgba(46,125,92,0.05)',
        'glow-blue-strong': '0 0 0 1px rgba(15,41,33,0.1)',
        'card': '0 1px 3px rgba(15,41,33,0.06), 0 1px 2px rgba(0,0,0,0.02)',
        'card-hover': '0 4px 12px rgba(15,41,33,0.05), 0 1px 3px rgba(0,0,0,0.02)',
        'soft': '0 1px 2px rgba(0,0,0,0.04)',
      },
      animation: {
        'marquee-scroll': 'cs-marquee-scroll 45s linear infinite',
        'marquee-reverse': 'cs-marquee-scroll 45s linear infinite reverse',
        'fade-up': 'fadeUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scale-in': 'scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        'cs-marquee-scroll': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.98)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'accent-gradient': 'linear-gradient(135deg, #0F2921, #2E7D5C)',
      },
    },
  },
  plugins: [],
};
