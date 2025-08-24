import { DefaultTheme } from 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      primary: string;
      secondary: string;
      accent: string;
      neutral: string;
      success: string;
      background: string;
      surface: string;
      text: string;
      textSecondary: string;
      border: string;
      warning: string;
      error: string;
      overlay: string;
    };
    shadows: {
      small: string;
      medium: string;
      large: string;
    };
    breakpoints: {
      mobile: string;
      tablet: string;
      desktop: string;
    };
    gradients: {
      primary: string;
      secondary: string;
      accent: string;
    };
  }
}

export const lightTheme: DefaultTheme = {
  colors: {
    primary: '#143282',      // Deep Navy Blue
    secondary: '#0060cc',    // Bright Blue
    accent: '#a3b4a2',      // Sage Green
    neutral: '#96a5af',      // Cool Gray
    success: '#386641',      // Forest Green
    background: '#ffffff',   // Pure white
    surface: '#f8fafc',      // Very light gray
    text: '#1a202c',         // Very dark gray for excellent contrast
    textSecondary: '#4a5568', // Medium gray for secondary text
    border: '#e2e8f0',       // Light gray border
    warning: '#d69e2e',      // Amber
    error: '#e53e3e',        // Red
    overlay: 'rgba(20, 50, 130, 0.1)', // Primary color overlay
  },
  shadows: {
    small: '0 2px 4px rgba(20, 50, 130, 0.1)',
    medium: '0 10px 25px rgba(20, 50, 130, 0.15)',
    large: '0 20px 40px rgba(20, 50, 130, 0.2)',
  },
  breakpoints: {
    mobile: '768px',
    tablet: '1024px',
    desktop: '1200px',
  },
  gradients: {
    primary: 'linear-gradient(135deg, #143282, #0060cc)',
    secondary: 'linear-gradient(135deg, #0060cc, #a3b4a2)',
    accent: 'linear-gradient(135deg, #a3b4a2, #386641)',
  },
};

export const darkTheme: DefaultTheme = {
  colors: {
    primary: '#4a90e2',      // Lighter blue for dark mode
    secondary: '#66b3ff',    // Lighter secondary blue
    accent: '#c4d4c3',       // Lighter sage green
    neutral: '#b8c5cc',      // Lighter cool gray
    success: '#5a8c6a',      // Lighter forest green
    background: '#0f1419',   // Very dark navy
    surface: '#1a202c',      // Dark slate
    text: '#f7fafc',         // Very light gray for excellent contrast
    textSecondary: '#cbd5e1', // Light gray for secondary text
    border: '#2d3748',        // Dark gray border
    warning: '#f6ad55',       // Light amber
    error: '#fc8181',         // Light red
    overlay: 'rgba(74, 144, 226, 0.1)', // Primary color overlay
  },
  shadows: {
    small: '0 2px 4px rgba(0, 0, 0, 0.3)',
    medium: '0 10px 25px rgba(74, 144, 226, 0.25)',
    large: '0 20px 40px rgba(0, 0, 0, 0.4)',
  },
  breakpoints: {
    mobile: '768px',
    tablet: '1024px',
    desktop: '1200px',
  },
  gradients: {
    primary: 'linear-gradient(135deg, #4a90e2, #66b3ff)',
    secondary: 'linear-gradient(135deg, #66b3ff, #c4d4c3)',
    accent: 'linear-gradient(135deg, #c4d4c3, #5a8c6a)',
  },
};
