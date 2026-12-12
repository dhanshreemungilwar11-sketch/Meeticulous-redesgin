/** @type {import('tailwindcss').Config} */
// Tokens mirror the live meeticulous.com design system (CSS vars on :root).
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: '#FDF2F4', 100: '#FBE3E8', 200: '#F5C2CD', 300: '#EB93A6', 400: '#D65A79',
          500: '#B8224C', 600: '#960D32', 700: '#7A0A28', 800: '#5C0820', 900: '#3D0516',
        },
        rose: { 400: '#E87A92', 500: '#E0506F', 600: '#C43A59', 700: '#A12A47' },
        pink: { 50: '#FFF7F9', 100: '#FFF1F4', 200: '#FFE4EA', 300: '#FFC9D3', 400: '#FF9FB0' },
        cream: '#FBF5F3',
        ink: { DEFAULT: '#2B0A14', 2: '#432A2E', muted: '#6B524F', disabled: '#A8898E' },
        line: '#F3E1E5',
        neutral: {
          100: '#F5ECEA', 200: '#EBDCD9', 300: '#D9C4C0', 400: '#B39A96', 500: '#8C716D',
        },
        marigold: { 100: '#FDF0D2', 300: '#F9D684', 400: '#F6C35A', 600: '#C68A12', 800: '#5A3A00' },
        success: { fg: '#1F7A4D', bg: '#E3F4EA' },
        warning: { fg: '#8A4B00', bg: '#FDF0D2' },
        danger: { fg: '#B42318', bg: '#FDE8E6' },
        info: { fg: '#2F5DA8', bg: '#E6EEFA' },
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Bricolage Grotesque"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      borderRadius: { sm: '10px', md: '16px', lg: '20px', xl: '24px', '2xl': '28px' },
      boxShadow: {
        sm: '0 1px 2px rgba(61,5,22,.06),0 1px 1px rgba(61,5,22,.04)',
        soft: '0 8px 30px rgba(23,32,51,.05)',
        lift: '0 24px 60px -28px rgba(16,24,40,.18)',
        hard: '6px 6px 0 #2B0A14',
        'hard-sm': '4px 4px 0 #2B0A14',
        focus: '0 0 0 2px #FBF5F3, 0 0 0 5px #E0506F',
      },
      maxWidth: { page: '1200px' },
      transitionTimingFunction: { out: 'cubic-bezier(.2,.8,.2,1)' },
    },
  },
  plugins: [],
};
