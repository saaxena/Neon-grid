export const theme = {
  colors: {
    primary: {
      gradient: 'from-indigo-600 via-purple-600 to-pink-500',
      textGradient: 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500',
      light: '#6366f1',
      dark: '#4f46e5',
      neon: '#00ffff'
    },
    background: {
      dark: 'bg-black',
      light: 'bg-gray-50'
    },
    border: {
      dark: 'border-gray-800',
      light: 'border-gray-200'
    },
    text: {
      dark: 'text-white',
      darkSecondary: 'text-gray-300',
      light: 'text-gray-900',
      lightSecondary: 'text-gray-600'
    }
  },
  fonts: {
    heading: 'font-black tracking-tight',
    body: 'font-medium',
    code: 'font-mono text-sm leading-relaxed'
  },
  animations: {
    tabTransition: {
      type: "spring",
      bounce: 0.15,
      duration: 0.4,
      stiffness: 200,
      damping: 25
    },
    fadeIn: {
      duration: 0.25,
      ease: [0.25, 0.1, 0.25, 1.0]
    }
  },
  shadows: {
    button: '0 10px 15px -3px rgba(79, 70, 229, 0.3)'
  }
} 