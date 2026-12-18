export const theme = {
  colors: {
    // Dark blue palette
    primary: '#1a237e',       // Deep blue
    primaryLight: '#283593',  // Slightly lighter
    primaryDark: '#0d1b5e',   // Darker
    secondary: '#3949ab',     // Accent blue
    accent: '#5c6bc0',        // Lighter accent
    
    // Backgrounds
    bgPrimary: '#0a1030',     // Main background - very dark blue
    bgSecondary: '#121a4a',   // Card background
    bgTertiary: '#1a237e',    // Input background
    
    // Text
    textPrimary: '#e8eaf6',   // Main text
    textSecondary: '#9fa8da', // Secondary text
    textMuted: '#7986cb',     // Muted text
    textOnPrimary: '#ffffff', // Text on primary buttons
    
    // Borders
    border: '#303f9f',
    borderLight: '#3f51b5',
    
    // Status
    success: '#2e7d32',
    warning: '#f9a825',
    error: '#c62828',
    
    // Shadows
    shadow: 'rgba(0, 0, 0, 0.3)',
    shadowStrong: 'rgba(0, 0, 0, 0.5)',
  },
  
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
  },
  
  borderRadius: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    full: '9999px',
  },
  
  fontSizes: {
    xs: '12px',
    sm: '14px',
    md: '16px',
    lg: '18px',
    xl: '22px',
    xxl: '28px',
    xxxl: '36px',
  },
  
  fontWeights: {
    regular: 400,
    medium: 500,
    semiBold: 600,
    bold: 700,
  },
  
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
  },
  
  transitions: {
    fast: '150ms ease',
    normal: '250ms ease',
    slow: '350ms ease',
  },
  
  shadows: {
    sm: '0 2px 4px rgba(0, 0, 0, 0.2)',
    md: '0 4px 12px rgba(0, 0, 0, 0.3)',
    lg: '0 8px 24px rgba(0, 0, 0, 0.4)',
  },
};

export type Theme = typeof theme;