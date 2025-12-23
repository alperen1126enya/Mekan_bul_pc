module.exports = {
    content: [
        "./app/renderer/**/*.{js,jsx,ts,tsx}",
        "./app/renderer/index.html"
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#fafafa',
                    100: '#f5f5f5',
                    200: '#e5e5e5',
                    300: '#d4d4d4',
                    400: '#a3a3a3',
                    500: '#737373',
                    600: '#525252',
                    700: '#404040',
                    800: '#262626',
                    900: '#151515',  // Main dark background
                    950: '#0a0a0a'
                },
                accent: {
                    300: '#c4365a',
                    400: '#b31d47',
                    500: '#93022E',  // Main accent color (burgundy)
                    600: '#7a0226',
                    700: '#62021f'
                },
                success: '#22c55e',
                warning: '#f59e0b',
                error: '#ef4444'
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif']
            },
            backdropBlur: {
                xs: '2px'
            },
            animation: {
                'fade-in': 'fadeIn 0.3s ease-out',
                'slide-up': 'slideUp 0.3s ease-out',
                'slide-in-right': 'slideInRight 0.3s ease-out',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite'
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' }
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                slideInRight: {
                    '0%': { opacity: '0', transform: 'translateX(20px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' }
                }
            }
        }
    },
    plugins: []
};
