/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 70%, 50%)',
        accent: 'hsl(130, 70%, 50%)',
        bg: 'hsl(210, 20%, 8%)',
        surface: 'hsl(210, 15%, 12%)',
        surfaceLight: 'hsl(210, 15%, 16%)',
        textPrimary: 'hsl(210, 20%, 95%)',
        textSecondary: 'hsl(210, 20%, 70%)',
        border: 'hsl(210, 15%, 20%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 20%, 0%, 0.3)',
      }
    },
  },
  plugins: [],
}