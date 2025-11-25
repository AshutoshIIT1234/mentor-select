/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'nextute-blue': '#1b5a58',
        'nextute-teal': '#1b5a58',
        'nextute-green': '#2a7d7a',
        'nextute-light': '#9bc5c3',
        primary: '#1b5a58',
        accent: '#1b5a58',
        background: '#F8FAFC',
        text: '#0F172A',
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(27, 90, 88, 0.25)',
        'glow-lg': '0 0 30px rgba(27, 90, 88, 0.3)',
      },
      backgroundImage: {
        'nextute-gradient': 'linear-gradient(135deg, #1b5a58, #2a7d7a)',
        'nextute-gradient-hover': 'linear-gradient(135deg, #2a7d7a, #9bc5c3)',
        'nextute-text-gradient': 'linear-gradient(90deg, #1b5a58, #2a7d7a, #9bc5c3)',
      },
    },
  },
  plugins: [],
}
