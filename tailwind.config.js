export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {},
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        light: {
          primary: '#06b6d4',
          secondary: '#0891b2',
          accent: '#22d3ee',
          neutral: '#3d4451',
          'base-100': '#ffffff',
          'base-200': '#f3f4f6',
          'base-300': '#e5e7eb',
        },
      },
      {
        dark: {
          primary: '#06b6d4',
          secondary: '#0891b2',
          accent: '#22d3ee',
          neutral: '#1f2937',
          'base-100': '#1f2937',
          'base-200': '#111827',
          'base-300': '#0f172a',
        },
      },
    ],
  },
}
