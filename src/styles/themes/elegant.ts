import { Theme } from './theme.types';

/**
 * Elegant Choconnect Theme
 *
 * Features:
 * - Refined, sophisticated color palette with muted tones
 * - Serif fonts throughout for a classic, premium feel
 * - Larger spacing for breathing room
 * - Softer border radius
 * - Slower, more graceful animations
 *
 * Best for: High-end B2B presentations, luxury positioning
 */
export const elegantTheme: Theme = {
  name: 'elegant',

  colors: {
    // Primary: Deep burgundy - sophisticated and luxurious
    primary: 'hsl(350, 45%, 45%)', // Deep burgundy

    // Secondary: Warm taupe - refined and elegant
    secondary: 'hsl(30, 15%, 55%)', // Warm taupe

    // Accent: Soft gold - subtle luxury
    accent: 'hsl(45, 80%, 75%)', // Soft gold

    // Backgrounds and foregrounds
    background: 'hsl(40, 20%, 97%)', // Warm off-white
    foreground: 'hsl(0, 0%, 20%)', // Charcoal

    // Muted text
    muted: 'hsl(40, 15%, 92%)', // Light beige
    mutedForeground: 'hsl(0, 0%, 45%)', // Medium gray

    // Border and input
    border: 'hsl(40, 10%, 85%)', // Soft beige-gray
    input: 'hsl(40, 10%, 85%)', // Same as border

    // Focus ring (softer than primary)
    ring: 'hsl(350, 40%, 55%)', // Lighter burgundy

    // Card backgrounds
    card: 'hsl(0, 0%, 100%)', // Pure white for contrast
    cardForeground: 'hsl(0, 0%, 20%)', // Charcoal

    // Popover
    popover: 'hsl(0, 0%, 100%)', // White
    popoverForeground: 'hsl(0, 0%, 20%)', // Charcoal

    // Destructive (softer red)
    destructive: 'hsl(0, 60%, 50%)', // Softer red
    destructiveForeground: 'hsl(0, 0%, 100%)', // White
  },

  typography: {
    fontFamily: {
      heading: 'Playfair Display, Baskerville, Georgia, serif',
      body: 'Crimson Text, Garamond, Georgia, serif',
      mono: '"IBM Plex Mono", "Courier New", monospace',
    },
    scale: 1.2, // Minor third scale (larger text hierarchy)
  },

  spacing: {
    unit: 4,
    scale: [0, 4, 8, 16, 24, 32, 40, 56, 72, 96, 128, 160, 192, 256], // More generous spacing
  },

  borderRadius: {
    base: '0.25rem', // 4px - more subtle
    lg: '0.5rem', // 8px
    xl: '0.75rem', // 12px
    full: '9999px',
  },

  animations: {
    duration: {
      fast: 200,
      normal: 400,
      slow: 700, // Slower, more graceful
    },
    easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)', // Ease-in-out-quad (smoother)
  },
};
