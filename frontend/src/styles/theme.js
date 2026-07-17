export const theme = {
  colors: {
    background: '#0a0a0a',
    surface: '#111111',
    surfaceElevated: '#1a1a1a',
    border: 'rgba(255, 255, 255, 0.05)',
    borderHover: 'rgba(255, 255, 255, 0.1)',
    text: {
      primary: '#ffffff',
      secondary: 'rgba(255, 255, 255, 0.7)',
      tertiary: 'rgba(255, 255, 255, 0.4)',
    },
    accent: {
      neonBlue: '#00f0ff',
      electricCyan: '#00e5ff',
      purpleGlow: '#b538ff',
    },
    status: {
      success: '#00e5ff',
      warning: '#facc15',
      error: '#ff3366',
      info: '#00f0ff',
    }
  },
  animations: {
    easing: [0.25, 1, 0.5, 1], // fluid cubic-bezier
    timings: {
      fast: 0.2,
      base: 0.4,
      slow: 0.7,
      cinematic: 1.2
    }
  },
  glassmorphism: {
    panel: 'bg-[rgba(26,26,26,0.4)] backdrop-blur-xl border border-[rgba(255,255,255,0.05)]',
    card: 'bg-[rgba(17,17,17,0.6)] backdrop-blur-md border border-[rgba(255,255,255,0.05)]'
  }
};
