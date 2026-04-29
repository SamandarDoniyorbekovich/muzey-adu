module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#f1ebdd',
        'paper-2': '#e8ddc6',
        ink: '#141210',
        'ink-2': '#2a251e',
        muted: '#6b5f4c',
        oxblood: '#7a1418',
        'oxblood-deep': '#4a0c0f',
        gold: '#a8893f',
      },
      fontFamily: {
        serif: ['Spectral', 'Georgia', 'serif'],
        display: ['Cormorant Garamond', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
}