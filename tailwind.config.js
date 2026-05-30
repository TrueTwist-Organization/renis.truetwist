/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        black: '#ffffff',
        white: '#111111',
        orange: {
          50: '#fffdf0',
          100: '#fef8d1',
          200: '#fdf0a2',
          300: '#fce368',
          400: '#fad333',
          500: '#ffc107',
          600: '#ffb300',
          700: '#d99000',
          800: '#b07100',
          900: '#905a02',
          950: '#523000',
        },
        stone: {
          950: '#fafaf9',
          900: '#f5f5f4',
          800: '#e7e5e4',
          700: '#d6d3d1',
          600: '#a8a29e',
          500: '#78716c',
          400: '#57534e',
          300: '#44403c',
          200: '#292524',
          100: '#1c1917',
          50: '#0c0a09',
        },
        gray: {
          950: '#f9fafb',
          900: '#f3f4f6',
          800: '#e5e7eb',
          700: '#d1d5db',
          600: '#9ca3af',
          500: '#6b7280',
          400: '#4b5563',
          300: '#374151',
          200: '#1f2937',
          100: '#111827',
          50: '#030712',
        },
        zinc: {
          950: '#fafafa',
          900: '#f4f4f5',
          800: '#e4e4e7',
          700: '#d4d4d8',
          600: '#a1a1aa',
          500: '#71717a',
          400: '#52525b',
          300: '#3f3f46',
          200: '#27272a',
          100: '#18181b',
          50: '#09090b',
        }
      },
      keyframes: {
        spotlight: {
          '0%': {
            opacity: '0',
            transform: 'translate(-72%, -62%) scale(0.5)',
          },
          '100%': {
            opacity: '1',
            transform: 'translate(-50%, -40%) scale(1)',
          },
        },
      },
      animation: {
        spotlight: 'spotlight 2s ease 0.75s 1 forwards',
      },
    },
  },
  plugins: [],
}
