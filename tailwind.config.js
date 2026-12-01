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
        // ── Base canvas ───────────────────────────
        bg:      '#f1ede7',   /* Arena */
        surface: '#ffffff',
        text:    '#000000',
        'text-muted': '#9f9b93',
        'text-dark':  '#55534e',
        accent:       '#d9cec2',   /* Beige calido */
        'accent-light': '#e9e3da',
        taupe:        '#bfaf9e',

        // ── Colores de marca D Bonita ─────────────
        brand:          '#ffcd4d',   /* amarillo logo */
        'brand-dark':   '#e0ac24',
        'brand-light':  '#fff4a9',
        'brand-highlight': '#ffde59',
        'brand-blue':   '#7dceee',   /* azul logo */
        'brand-blue-light': '#e1f3ff',
        'brand-sky':    '#38b6ff',
        navy:           '#074ba4',   /* boton principal */
        'navy-dark':    '#053a80',
        verde:          '#1d8978',   /* confirmaciones */

        // ── Alias (compatibilidad componentes) ───
        primary:      '#ffcd4d',
        'primary-dark': '#e0ac24',
        pomegranate:  '#ffcd4d',
        lemon:        '#ffcd4d',
        'lemon-light':  '#fff4a9',
        'lemon-dark':   '#e0ac24',
        ube:          '#7dceee',
        'ube-light':    '#e1f3ff',
        matcha:       '#7dceee',
        'matcha-dark':  '#000000',
        'matcha-light': '#e1f3ff',
        slushie:      '#7dceee',
        blueberry:    '#38b6ff',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Arial', 'sans-serif'],
        sans:    ['"Plus Jakarta Sans"', 'Arial', 'sans-serif'],
        mono:    ['"Space Mono"', 'monospace'],
      },
      borderRadius: {
        sharp:   '4px',
        card:    '12px',
        feature: '24px',
        section: '40px',
        pill:    '9999px',
      },
      boxShadow: {
        clay: 'rgba(0,0,0,0.10) 0px 1px 1px, rgba(0,0,0,0.04) 0px -1px 1px inset, rgba(0,0,0,0.05) 0px -0.5px 1px',
        hard: 'rgb(0,0,0) -7px 7px',
      },
      animation: {
        ticker: 'ticker 30s linear infinite',
      },
      keyframes: {
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.bg-gradient-radial': {
          backgroundImage: 'radial-gradient(var(--tw-gradient-stops))',
        },
      })
    },
  ],
}
