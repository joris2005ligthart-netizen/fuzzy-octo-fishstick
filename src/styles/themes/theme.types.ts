/**
 * Theme System Type Definitions
 *
 * Defines the structure for the modular theme system that allows
 * easy switching between different visual styles (default, elegant, modern).
 */

export interface Theme {
  /** Unique identifier for the theme */
  name: string;

  /** Color palette for the theme */
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    border: string;
    input: string;
    ring: string;
    card: string;
    cardForeground: string;
    popover: string;
    popoverForeground: string;
    destructive: string;
    destructiveForeground: string;
  };

  /** Typography configuration */
  typography: {
    fontFamily: {
      heading: string;
      body: string;
      mono?: string;
    };
    scale: number;
  };

  /** Spacing scale */
  spacing: {
    unit: number;
    scale: number[];
  };

  /** Border radius values */
  borderRadius: {
    base: string;
    lg: string;
    xl: string;
    full: string;
  };

  /** Animation configuration */
  animations: {
    duration: {
      fast: number;
      normal: number;
      slow: number;
    };
    easing: string;
  };
}

/**
 * Theme registry - maps theme names to theme objects
 */
export type ThemeRegistry = {
  [key: string]: Theme;
};

/**
 * Available theme variants
 */
export type ThemeVariant = 'default' | 'elegant' | 'modern';
