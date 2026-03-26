/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: {
            dark: '#2B3B2B',
            DEFAULT: '#3D4F3D',
          },
          accent: {
            DEFAULT: '#B8CF4B',
            hover: '#A5BB3D',
          },
          olive: '#6B7B3A',
        },
        fontFamily: {
          sans: ['Inter', 'system-ui', 'sans-serif'],
        },
      },
    },
    plugins: [],
  }
  