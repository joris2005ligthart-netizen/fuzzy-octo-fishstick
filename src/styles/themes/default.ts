import { Theme } from './theme.types';

/**
 * Default Choconnect Theme
 *
 * Features:
 * - Warm chocolate and amber color palette
 * - Inter font for body text (clean, professional)
 * - Playfair Display for headings (elegant, premium)
 * - Balanced spacing and border radius
 * - Smooth animations
 */
export const defaultTheme: Theme = {
  name: 'default',

  colors: {
    // Primary: Amber 600 - warm, inviting CTA color
    primary: 'hsl(35, 95%, 53%)', // #d97706

    // Secondary: Chocolate 500 - rich, premium feel
    secondary: 'hsl(18, 49%, 49%)', // #b86841

    // Accent: Lighter amber for highlights
    accent: 'hsl(38, 100%, 82%)', // Light amber

    // Backgrounds and foregrounds
    background: 'hsl(0, 0%, 100%)', // White
    foreground: 'hsl(20, 14%, 4%)', // Very dark chocolate

    // Muted text
    muted: 'hsl(60, 5%, 96%)', // Very light gray
    mutedForeground: 'hsl(25, 5%, 45%)', // Medium gray-brown

    // Border and input
    border: 'hsl(20, 6%, 90%)', // Light gray-brown
    input: 'hsl(20, 6%, 90%)', // Same as border

    // Focus ring (matches primary)
    ring: 'hsl(35, 95%, 53%)', // Amber 600

    // Card backgrounds
    card: 'hsl(0, 0%, 100%)', // White
    cardForeground: 'hsl(20, 14%, 4%)', // Very dark chocolate

    // Popover (tooltips, dropdowns)
    popover: 'hsl(0, 0%, 100%)', // White
    popoverForeground: 'hsl(20, 14%, 4%)', // Very dark chocolate

    // Destructive (errors, delete actions)
    destructive: 'hsl(0, 84%, 60%)', // Red
    destructiveForeground: 'hsl(60, 9%, 98%)', // Off-white
  },

  typography: {
    fontFamily: {
      heading: 'Playfair Display, Georgia, serif',
      body: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      mono: '"Fira Code", "Courier New", monospace',
    },
    scale: 1.125, // Major second scale (1.125x multiplier)
  },

  spacing: {
    unit: 4, // Base unit in pixels
    scale: [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128], // px values
  },

  borderRadius: {
    base: '0.5rem', // 8px
    lg: '0.75rem', // 12px
    xl: '1rem', // 16px
    full: '9999px', // Fully rounded
  },

  animations: {
    duration: {
      fast: 150, // ms
      normal: 300, // ms
      slow: 500, // ms
    },
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)', // ease-in-out
  },
};
