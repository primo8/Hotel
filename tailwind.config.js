/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060F1E',
          900: '#0B1F3A',
          850: '#0F284B',
          800: '#14335E',
          700: '#1C4278',
          600: '#255598',
        },
        brand: {
          blue: '#1565C0',
          hover: '#0D47A1',
          light: '#EAF4FF',
          accent: '#2563EB',
          sky: '#38BDF8',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F3E5AB',
          dark: '#B38F24',
          accent: '#C5A880',
        },
        surface: {
          light: '#F8FAFC',
          muted: '#F1F5F9',
          card: '#FFFFFF',
          dark: '#0B1F3A',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        'luxury': '0 10px 40px -10px rgba(11, 31, 58, 0.12)',
        'luxury-hover': '0 20px 50px -12px rgba(11, 31, 58, 0.22)',
        'luxury-card': '0 4px 25px 0 rgba(11, 31, 58, 0.06)',
        'glow-blue': '0 0 30px rgba(21, 101, 192, 0.35)',
        'glow-gold': '0 0 25px rgba(212, 175, 55, 0.35)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        }
      }
    },
  },
  plugins: [],
}
