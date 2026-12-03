import canopyPreset from '@digitalcanopy/ui/tailwind.preset';

export default {
  presets: [canopyPreset],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0c0a09',
        amberledger: '#f59e0b'
      }
    }
  }
};
