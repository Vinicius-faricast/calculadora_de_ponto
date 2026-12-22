export const theme = {
  colors: {
    // Dark blue palette
    primary: '#511a7e',       // Deep blue
    primaryLight: '#4d2893',  // Slightly lighter
    primaryDark: '#370d5e',   // Darker
    secondary: '#6a39ab',     // Accent blue
    accent: '#7f6ef1',        // Lighter accent
    
    // Backgrounds
    bgPrimary: '#242424',     // Main background - very dark blue
    bgSecondary: '#292738',   // Card background
    bgTertiary: '#363447',    // Input background
    
    // Text
    textPrimary: '#e8eaf6',   // Main text
    textSecondary: '#e1e1e6', // Secondary text
    textMuted: '#7986cb',     // Muted text
    textOnPrimary: '#ffffff', // Text on primary buttons
    
    // Borders
    border: '#bd5ff3',
    borderLight: '#e6c2fa',
    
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

    // - Dark: #242424 (36, 36, 36) - primary background
    // - Secondary dark: #292738 (41, 39, 56) - card background  
    // - Tertiary dark: #363447 (54, 52, 71) - input background
    // - Light text: #e1e1e6 (225, 225, 230) - main text
    // - Purple accent: #7f6ef1 and variants

export type Theme = typeof theme;