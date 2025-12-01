// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{html,ts}" // همه فایل‌های Angular رو پوشش میده
  ],
  theme: {
    extend: {
      colors: {
        'brand-card': '#111827',   // رنگ کارت تیره
        'brand-neon': '#00FF7F',   // سبز نئونی
        'brand-cyan': '#00CED1',   // آبی فیروزه‌ای
        'brand-gold': '#FFD700'    // طلایی برای هایلایت
      },
      boxShadow: {
        premium: '0 8px 24px rgba(0, 255, 127, 0.15)', // سایه لوکس
        glow: '0 0 0 2px rgba(0, 255, 127, 0.35)'      // افکت گلو
      },
      animation: {
        'pulse-slow': 'pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fade-in 400ms ease-out both'
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0, transform: 'translateY(6px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: [],
}
