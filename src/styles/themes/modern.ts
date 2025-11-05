import { Theme } from './theme.types';

/**
 * Modern Choconnect Theme
 *
 * Features:
 * - Bold, high-contrast color palette
 * - Sans-serif fonts throughout for clean, contemporary feel
 * - Tight spacing for information density
 * - Sharp corners with minimal border radius
 * - Fast, snappy animations
 *
 * Best for: Tech-forward companies, startups, modern brands
 */
export const modernTheme: Theme = {
  name: 'modern',

  colors: {
    // Primary: Vibrant orange - bold and energetic
    primary: 'hsl(25, 95%, 53%)', // Vibrant orange

    // Secondary: Deep slate - strong and modern
    secondary: 'hsl(215, 25%, 27%)', // Deep slate blue

    // Accent: Electric blue - modern tech feel
    accent: 'hsl(200, 95%, 55%)', // Electric blue

    // Backgrounds and foregrounds (high contrast)
    background: 'hsl(0, 0%, 100%)', // Pure white
    foreground: 'hsl(0, 0%, 0%)', // Pure black

    // Muted text
    muted: 'hsl(0, 0%, 96%)', // Light gray
    mutedForeground: 'hsl(0, 0%, 40%)', // Medium gray

    // Border and input
    border: 'hsl(0, 0%, 85%)', // Light gray
    input: 'hsl(0, 0%, 85%)', // Same as border

    // Focus ring (vibrant)
    ring: 'hsl(200, 95%, 55%)', // Electric blue

    // Card backgrounds
    card: 'hsl(0, 0%, 100%)', // White
    cardForeground: 'hsl(0, 0%, 0%)', // Black

    // Popover
    popover: 'hsl(0, 0%, 100%)', // White
    popoverForeground: 'hsl(0, 0%, 0%)', // Black

    // Destructive (bright red)
    destructive: 'hsl(0, 100%, 50%)', // Bright red
    destructiveForeground: 'hsl(0, 0%, 100%)', // White
  },

  typography: {
    fontFamily: {
      heading: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      body: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      mono: '"JetBrains Mono", "Fira Code", monospace',
    },
    scale: 1.15, // Tighter scale for modern, compact look
  },

  spacing: {
    unit: 4,
    scale: [0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80], // Tighter spacing
  },

  borderRadius: {
    base: '0.375rem', // 6px
    lg: '0.5rem', // 8px
    xl: '0.75rem', // 12px
    full: '9999px',
  },

  animations: {
    duration: {
      fast: 100, // Very snappy
      normal: 200,
      slow: 350,
    },
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)', // Ease-out-expo (snappy)
  },
};
