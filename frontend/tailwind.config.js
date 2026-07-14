/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#14181D',
        surface: '#1D232B',
        surface2: '#252C36',
        hairline: '#333B46',
        ink: '#E8E6E1',
        muted: '#8B93A0',
        ember: '#E8935C',
        emberDim: '#B96B3E',
        moss: '#7A9B76',
        mossDim: '#5C7A59'
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      boxShadow: {
        ember: '0 0 24px 2px rgba(232, 147, 92, 0.25)'
      }
    }
  },
  plugins: []
};
