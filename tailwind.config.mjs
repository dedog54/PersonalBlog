/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#1a1a1a',
          card: '#242424',
          border: '#333333',
          text: '#e5e5e5',
          muted: '#a3a3a3',
        },
        light: {
          bg: '#fafafa',
          card: '#ffffff',
          border: '#e5e5e5',
          text: '#171717',
          muted: '#737373',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Noto Serif SC', 'Georgia', 'serif'],
      },
      maxWidth: {
        content: '720px',
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
        'card-hover': '0 10px 40px rgba(0,0,0,0.1)',
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            maxWidth: '720px',
            color: theme('colors.light.text'),
            a: {
              color: theme('colors.blue.600'),
              textDecoration: 'none',
              '&:hover': {
                textDecoration: 'underline',
              },
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
          },
        },
        dark: {
          css: {
            color: theme('colors.dark.text'),
            a: {
              color: theme('colors.blue.400'),
            },
            h1: { color: theme('colors.dark.text') },
            h2: { color: theme('colors.dark.text') },
            h3: { color: theme('colors.dark.text') },
            h4: { color: theme('colors.dark.text') },
            strong: { color: theme('colors.dark.text') },
            code: { color: theme('colors.dark.text') },
            blockquote: { color: theme('colors.dark.muted') },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
