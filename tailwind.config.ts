import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  safelist: [
    // =========================================================================
    // TODO: Add your brand color classes here so Tailwind generates them
    // =========================================================================
    'bg-primary',
    'text-primary-foreground',
    'hover:bg-primary/90',
    'bg-secondary',
    'text-secondary-foreground',
    // 'bg-brand-primary',
    // 'text-brand-primary',
    // 'border-brand-primary',
  ],
  theme: {
    extend: {
      colors: {
        // =====================================================================
        // BRAND COLORS — Replace with your project's palette
        // =====================================================================
        brand: {
          primary: '#7C3AED',       // Main brand color
          'primary-light': '#A78BFA', // Lighter variant
          secondary: '#06B6D4',     // Accent / secondary
          accent: '#EC4899',        // Highlight / CTA
        },

        // =====================================================================
        // SHADCN-VUE DESIGN TOKENS (CSS variable-based)
        // These map to CSS variables in assets/css/tailwind.css
        // =====================================================================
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
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [],
} satisfies Config
