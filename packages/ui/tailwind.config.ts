import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'var(--font-sans)', 'sans-serif'],
      },
      colors: {
        'kreatr-purple': '#635BFF',
        'kreatr-cyber': '#0FF5FF',
      },
    },
  },
  plugins: [],
};

export default config;
