/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#ffffff',
        panel: '#f8fafc',
        line: '#dbeafe',
        soft: '#93c5fd',
        brand: '#3b82f6',
        accent: '#2563eb',
        text: '#1f2937',
      },
      boxShadow: {
        glow: '0 10px 30px rgba(74, 125, 178, 0.14), 0 4px 12px rgba(0, 0, 0, 0.08)',
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(123, 162, 208, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(123, 162, 208, 0.1) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
