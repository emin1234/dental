import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
      },
      colors: {
        // PRIMARY – Dental teal (strukturirane nijanse)
        primary: {
          50:  '#EAF6F5',
          100: '#D6EEEC',
          200: '#A9D9D4',
          DEFAULT: '#3F9C96',   // malo “cleaner” od #4F9E97
          600: '#2F7D78',
          700: '#276964',
          foreground: '#FFFFFF',
        },

        // ACCENT – Warm apricot/amber (CTA koji svima legne)
        accent: {
          50:  '#FFF5E6',
          100: '#FFE7C2',
          200: '#FFD28F',
          DEFAULT: '#F2A94A',   // manje “mustard”, više “apricot”
          600: '#D9882E',
          700: '#B86D1F',
          foreground: '#1F2937',
        },

        // BACKGROUND – Warm minimal (premium osjećaj)
        background: {
          DEFAULT: '#FBFBFA',   // toplija bijela
          surface: '#F3F4F3',   // kartice/sekcije
          muted: '#EAF1F0',     // blagi teal tint za “medical clean” feel
        },

        // TEXT – stabilan kontrast
        text: {
          DEFAULT: '#111827',   // malo jače od #1F2937
          muted: '#4B5563',
          light: '#9CA3AF',
          white: '#FFFFFF',
        },

        // BORDER – warm neutral, manje “plastično”
        border: {
          DEFAULT: '#D5D8D6',
          light: '#E7E8E7',
          dark: '#C5C9C7',
        },

        // STATE COLORS – usklađene sa sistemom
        success: {
          DEFAULT: '#2FB8A0',
          light: '#D9F3EE',
          dark: '#1F8F7C',
        },
        error: {
          DEFAULT: '#D46A57',
          light: '#FBE7E2',
          dark: '#B4533C',
        },
        warning: {
          DEFAULT: '#F2A94A',
          light: '#F6E3BE',
          dark: '#D9882E',
        },
        info: {
          DEFAULT: '#3F9C96',
          light: '#EAF6F5',
          dark: '#2F7D78',
        },
      },

      spacing: {
        section: '6rem',
        'section-sm': '4rem',
      },
    },
  },
  plugins: [],
} satisfies Config;
