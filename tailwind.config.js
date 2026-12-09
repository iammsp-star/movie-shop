/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        reelipse: {
          background: '#0b0a09',
          foreground: '#ecebe7',
          'surface-1': '#0b0a09',
          'surface-2': '#0B0A09D9',
          'surface-3': '#141210',
          'surface-4': '#1f1c19',
          'accent-1': '#f2a93b',
          'accent-2': '#7fc98f',
          'accent-3': '#8fb3c9',
          'accent-4': '#ffcf7a',
          'muted-1': '#aaa398',
          'muted-2': '#0b0a09',
          'muted-3': '#ECEBE7CC',
          'muted-4': '#ECEBE7D9',
          border: '#2a2622',
        },
      },
      fontFamily: {
        geist: ['Geist Variable', 'Geist', 'system-ui', 'sans-serif'],
        'instrument-serif': ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      fontSize: {
        'h1': ['112px', { lineHeight: '1', fontWeight: '400' }],
        'h2': ['60px', { lineHeight: '1.1', fontWeight: '400' }],
        'h3': ['33.6px', { lineHeight: '1.2', fontWeight: '400' }],
        'body': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'xs': ['13px', { lineHeight: '1.5', fontWeight: '400' }],
        'sm': ['14px', { lineHeight: '1.5', fontWeight: '400' }],
        'base': ['16px', { lineHeight: '1.5', fontWeight: '400' }],
        'lg': ['18px', { lineHeight: '1.5', fontWeight: '400' }],
        'xl': ['20px', { lineHeight: '1.4', fontWeight: '400' }],
        '2xl': ['21.6px', { lineHeight: '1.3', fontWeight: '400' }],
        '3xl': ['28px', { lineHeight: '1.2', fontWeight: '400' }],
      },
      borderRadius: {
        'pill': '9999px',
        'pill-sm': '999px',
        'card': '10px',
        'card-lg': '12px',
        'card-sm': '9.6px',
      },
      boxShadow: {
        'card': '#FFFFFF2E 0px 1px 0px 0px inset, #FFFFFF14 0px 0px 0px 1px, #00000073 0px 1px 1px 0px, #0000008C 0px 8px 16px -6px, #000000D9 0px 28px 48px -22px',
        'card-hover': '#FFFFFF2E 0px 1px 0px 0px inset, #FFFFFF14 0px 0px 0px 1px, #00000073 0px 1px 1px 0px, #0000008C 0px 8px 16px -6px, #000000D9 0px 28px 48px -22px, #000000E6 0px 30px 50px -22px',
        'subtle': '#0000001A 0px 10px 15px -3px, #0000001A 0px 4px 6px -4px',
        'border-glow': '#FFFFFF12 0px 0px 0px 1px, #FFFFFF26 0px 0px 0px 1px',
      },
      spacing: {
        '3.5': '8px',
        '4': '16px',
        '3': '12px',
        '2.5': '10px',
        '1': '4px',
        '2.4': '9.6px',
        '1.6': '6.4px',
        '1.8': '7.2px',
      },
      maxWidth: {
        'content-sm': '620.568px',
        'content-md': '763.777px',
        'content-lg': '1320px',
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '200ms',
        'slow': '300ms',
      },
      keyframes: {
        'logo-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        'logo-electron': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'ai-sheen': {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'o-nudge': {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(2px)' },
        },
        'swiper-preloader-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'pr-sway': {
          '0%, 100%': { transform: 'rotate(-1deg)' },
          '50%': { transform: 'rotate(1deg)' },
        },
        'pr-ping': {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(1.5)', opacity: '0' },
        },
        'pr-rise': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        'logo-glow': 'logo-glow 3s ease-in-out infinite',
        'logo-electron': 'logo-electron 20s linear infinite',
        'ai-sheen': 'ai-sheen 3s linear infinite',
        'o-nudge': 'o-nudge 1s ease-in-out infinite',
        'swiper-preloader-spin': 'swiper-preloader-spin 1s linear infinite',
        'pr-sway': 'pr-sway 3s ease-in-out infinite',
        'pr-ping': 'pr-ping 2s ease-out infinite',
        'pr-rise': 'pr-rise 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
}