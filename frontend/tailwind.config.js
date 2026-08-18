/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        ink: {
          void: '#050403',
          base: '#0A0908',
          canvas: '#0F0D0B',
          surface: '#161412',
          elevated: '#1E1B18',
          overlay: '#282422',
        },
        ember: {
          DEFAULT: '#C94E28',
          bright: '#E0653A',
          glow: '#F07848',
          deep: '#9E3A1C',
        },
        saffron: {
          DEFAULT: '#C9A45C',
          light: '#DFC18A',
          deep: '#A8843E',
        },
        cream: {
          50: '#FDFBF7',
          100: '#FAF7F2',
          200: '#E8E4DD',
          300: '#C4BEB5',
          400: '#9A948A',
          500: '#736D64',
        },
        bg: {
          DEFAULT: '#0A0908',
          canvas: '#0F0D0B',
          surface: '#161412',
          elevated: '#1E1B18',
        },
        text: {
          primary: '#FAF7F2',
          secondary: '#9A948A',
          tertiary: '#736D64',
          muted: '#524E47',
        },
        border: {
          DEFAULT: 'rgba(250, 247, 242, 0.08)',
          subtle: 'rgba(250, 247, 242, 0.04)',
          strong: 'rgba(250, 247, 242, 0.14)',
        },
      },
      fontFamily: {
        display: ['Fraunces_600SemiBold', 'Georgia', 'serif'],
        sans: ['PlusJakartaSans_400Regular', 'System'],
        'sans-medium': ['PlusJakartaSans_500Medium', 'System'],
        'sans-semibold': ['PlusJakartaSans_600SemiBold', 'System'],
        'sans-bold': ['PlusJakartaSans_700Bold', 'System'],
        'sans-extrabold': ['PlusJakartaSans_800ExtraBold', 'System'],
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        '2xl': '24px',
        '3xl': '32px',
      },
      spacing: {
        18: '72px',
        22: '88px',
      },
    },
  },
  plugins: [],
};
