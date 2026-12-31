/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Original Mamio Brand Colours
        mamio: {
          pink: '#F20A75',
          blue: '#087DEB',
          green: '#42D52D',
          bubble: '#D8F5FF',
        },
        // Sunlit Storybook Wonderland Palette (from reference artboard)
        story: {
          sky: '#5ECBFF',
          'sky-light': '#C6F0FF',
          'sky-pale': '#EDF9FF',
          cloud: '#FFFFFF',
          wood: '#B96420',
          'wood-light': '#DA8436',
          'wood-dark': '#7D3E0D',
          meadow: '#48C745',
          'meadow-dark': '#279B37',
          ocean: '#0A4DA2',
          'ocean-deep': '#063373',
          sun: '#FFD12E',
          'sun-deep': '#F59E0B',
          berry: '#F20A75',
          navy: '#14335B',
          cream: '#FFF9EC',
        },
        // Semantic mapping across all existing pages
        fantasy: {
          teal: '#087DEB',
          'teal-deep': '#0A4DA2',
          'teal-light': '#5ECBFF',
          lavender: '#A78BFA',
          gold: '#FFD12E',
          blush: '#FF5C97',
          ivory: '#EDF9FF',
          ink: '#14335B',
        },
      },
      fontFamily: {
        display: ['"Fredoka"', '"Nunito"', 'system-ui', 'sans-serif'],
        sans: ['"Nunito"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 14px 36px -10px rgba(10, 77, 162, 0.16), 0 4px 12px -4px rgba(10, 77, 162, 0.08)',
        'story-card': '0 20px 44px -16px rgba(10, 77, 162, 0.18), 0 4px 14px -4px rgba(10, 77, 162, 0.08)',
        'wood': '0 10px 0 #7D3E0D, 0 18px 32px rgba(74, 34, 6, 0.34)',
        'btn-gold': '0 5px 0 #C47606, 0 12px 24px rgba(245, 158, 11, 0.38)',
        'btn-red': '0 5px 0 #B3074D, 0 12px 24px rgba(242, 10, 117, 0.35)',
        'btn-blue': '0 5px 0 #0552A8, 0 12px 24px rgba(8, 125, 235, 0.35)',
        'btn-green': '0 5px 0 #1B7A2C, 0 12px 24px rgba(66, 213, 45, 0.32)',
        'prism': '0 22px 48px -16px rgba(10, 77, 162, 0.2)',
        'card': '0 16px 38px -16px rgba(10, 77, 162, 0.14)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-12px) translateX(5px)' },
        },
        cloudDrift: {
          '0%, 100%': { transform: 'translateX(0px)' },
          '50%': { transform: 'translateX(22px)' },
        },
        shimmerSweep: {
          '0%': { transform: 'translateX(-120%) skewX(-20deg)' },
          '100%': { transform: 'translateX(220%) skewX(-20deg)' },
        },
        bobGentle: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-0.6deg)' },
          '50%': { transform: 'translateY(-8px) rotate(0.6deg)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'cloud-drift': 'cloudDrift 14s ease-in-out infinite',
        'shimmer-sweep': 'shimmerSweep 3s ease-in-out infinite',
        'bob-gentle': 'bobGentle 4.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
