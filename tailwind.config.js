module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Deep forest green
        primary: {
          DEFAULT: "#2D5A27", // primary-600
          50: "#F0F9F0", // primary-50
          100: "#D9F2D9", // primary-100
          200: "#B3E5B3", // primary-200
          300: "#8DD88D", // primary-300
          400: "#67CB67", // primary-400
          500: "#41BE41", // primary-500
          600: "#2D5A27", // primary-600
          700: "#1F3F1F", // primary-700
          800: "#112511", // primary-800
          900: "#081208", // primary-900
        },
        // Secondary Colors - Warm terracotta
        secondary: {
          DEFAULT: "#8B4513", // secondary-600
          50: "#FDF8F6", // secondary-50
          100: "#F9E8D9", // secondary-100
          200: "#F2D1B3", // secondary-200
          300: "#EBBA8D", // secondary-300
          400: "#E4A367", // secondary-400
          500: "#DD8C41", // secondary-500
          600: "#8B4513", // secondary-600
          700: "#6B340F", // secondary-700
          800: "#4B230A", // secondary-800
          900: "#2B1206", // secondary-900
        },
        // Accent Colors - Sustainable gold
        accent: {
          DEFAULT: "#D4AF37", // accent-600
          50: "#FEFCF5", // accent-50
          100: "#FDF6E3", // accent-100
          200: "#FAEDC7", // accent-200
          300: "#F7E4AB", // accent-300
          400: "#F4DB8F", // accent-400
          500: "#F1D273", // accent-500
          600: "#D4AF37", // accent-600
          700: "#B8952F", // accent-700
          800: "#9C7B27", // accent-800
          900: "#80611F", // accent-900
        },
        // Background Colors
        background: "#FEFEFE", // Pure white
        surface: "#F8F9FA", // Subtle gray - gray-50
        // Text Colors
        text: {
          primary: "#1A1A1A", // Near-black - gray-900
          secondary: "#6B7280", // Medium gray - gray-500
        },
        // Status Colors
        success: {
          DEFAULT: "#059669", // success-600 - emerald-600
          50: "#ECFDF5", // success-50 - emerald-50
          100: "#D1FAE5", // success-100 - emerald-100
          200: "#A7F3D0", // success-200 - emerald-200
          300: "#6EE7B7", // success-300 - emerald-300
          400: "#34D399", // success-400 - emerald-400
          500: "#10B981", // success-500 - emerald-500
          600: "#059669", // success-600 - emerald-600
          700: "#047857", // success-700 - emerald-700
          800: "#065F46", // success-800 - emerald-800
          900: "#064E3B", // success-900 - emerald-900
        },
        warning: {
          DEFAULT: "#D97706", // warning-600 - amber-600
          50: "#FFFBEB", // warning-50 - amber-50
          100: "#FEF3C7", // warning-100 - amber-100
          200: "#FDE68A", // warning-200 - amber-200
          300: "#FCD34D", // warning-300 - amber-300
          400: "#FBBF24", // warning-400 - amber-400
          500: "#F59E0B", // warning-500 - amber-500
          600: "#D97706", // warning-600 - amber-600
          700: "#B45309", // warning-700 - amber-700
          800: "#92400E", // warning-800 - amber-800
          900: "#78350F", // warning-900 - amber-900
        },
        error: {
          DEFAULT: "#DC2626", // error-600 - red-600
          50: "#FEF2F2", // error-50 - red-50
          100: "#FEE2E2", // error-100 - red-100
          200: "#FECACA", // error-200 - red-200
          300: "#FCA5A5", // error-300 - red-300
          400: "#F87171", // error-400 - red-400
          500: "#EF4444", // error-500 - red-500
          600: "#DC2626", // error-600 - red-600
          700: "#B91C1C", // error-700 - red-700
          800: "#991B1B", // error-800 - red-800
          900: "#7F1D1D", // error-900 - red-900
        },
        // Border Colors
        border: {
          DEFAULT: "#E5E7EB", // Light gray - gray-200
          light: "#F3F4F6", // gray-100
          dark: "#D1D5DB", // gray-300
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        accent: ['Playfair Display', 'serif'],
        playfair: ['Playfair Display', 'serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      boxShadow: {
        'natural': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'natural-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'natural-xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        'smooth': 'ease-in-out',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}