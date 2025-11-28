/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
      textColor: {
        primary: {
          DEFAULT: '#292D30',
        },
        secondary: {
          DEFAULT: '#6A6F77',
        },
        brand: {
          DEFAULT: '#4F6FF6',
        },
      },
      backgroundColor: {
        primary: {
          DEFAULT: '#ffffff',
        },
        secondary: {
          DEFAULT: '#F0F0F0',
        },
        brand: {
          DEFAULT: '#4F6FF6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Pretendard', 'sans-serif'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
          slate: 'hsl(var(--muted-slate))',
          gray: 'hsl(var(--muted-gray))',
          disabled: 'hsl(var(--muted-disabled))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          1: 'hsl(var(--chart-1))',
          2: 'hsl(var(--chart-2))',
          3: 'hsl(var(--chart-3))',
          4: 'hsl(var(--chart-4))',
          5: 'hsl(var(--chart-5))',
        },
        'foreground-secondary': 'hsl(var(--foreground-secondary))',
        warning: 'hsl(var(--warning))',
        success: 'hsl(var(--success))',
        tooltip: {
          DEFAULT: 'hsl(var(--tooltip))',
          foreground: 'hsl(var(--tooltip-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        0: 'var(--shadow-0)',
        2: 'var(--shadow-2)',
        4: 'var(--shadow-4)',
        8: 'var(--shadow-8)',
        16: 'var(--shadow-16)',
      },
      keyframes: {
        'star-shake': {
          '0%, 100%': { transform: 'rotate(0deg) scale(1)' },
          '25%': { transform: 'rotate(-5deg) scale(1.1)' },
          '50%': { transform: 'rotate(5deg) scale(1.1)' },
          '75%': { transform: 'rotate(-3deg) scale(1.05)' },
        },
      },
      animation: {
        'star-shake': 'star-shake 0.4s ease-in-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

