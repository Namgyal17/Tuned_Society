/** @type {import('tailwindcss').Config} */
// Design system v2: warm-black paper, bone text, one signal colour, hairlines
// instead of glows, near-square corners.
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                'bg-primary': '#0b0b0a',
                'bg-secondary': '#111110',
                'bg-tertiary': '#0e0e0d',
                'bg-card': '#151514',
                'accent-red': '#ff4020',
                'accent-red-hover': '#ff5a3d',
                'accent-red-dark': '#c9300f',
                'accent-yellow': '#e9b44c',
                'text-primary': '#f3efe6',
                'text-secondary': '#aaa59a',
                'text-muted': '#76726a',
                'line': 'rgba(243,239,230,0.12)',
            },
            fontFamily: {
                primary: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
                heading: ['Archivo', 'system-ui', 'sans-serif'],
                display: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
            },
            borderRadius: { DEFAULT: '2px', sm: '2px', md: '2px', lg: '2px', xl: '2px', '2xl': '2px', '3xl': '2px' },
            boxShadow: { glow: 'none' },
            keyframes: {
                scroll: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-100%)' } },
                fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
                fadeInUp: { '0%': { opacity: '0', transform: 'translateY(12px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
            },
            animation: {
                scroll: 'scroll 40s linear infinite',
                fadeIn: 'fadeIn 0.3s ease-out forwards',
                fadeInUp: 'fadeInUp 0.5s cubic-bezier(.2,.7,.2,1) forwards',
            },
        },
    },
    plugins: [],
}
