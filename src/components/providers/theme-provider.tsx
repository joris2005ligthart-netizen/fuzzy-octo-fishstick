'use client';

/**
 * Theme Provider Component
 *
 * Provides theme context to the entire application, allowing components
 * to access and switch between different theme variants.
 *
 * Usage:
 * ```tsx
 * <ThemeProvider initialTheme="default">
 *   <App />
 * </ThemeProvider>
 * ```
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Theme, ThemeVariant } from '@/styles/themes/theme.types';
import { themes } from '@/styles/themes';

interface ThemeContextType {
  /** Current active theme */
  theme: Theme;
  /** Name of the current theme variant */
  themeName: ThemeVariant;
  /** Function to switch to a different theme */
  setTheme: (themeName: ThemeVariant) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  /** Initial theme to use (defaults to 'default') */
  initialTheme?: ThemeVariant;
}

export function ThemeProvider({ children, initialTheme = 'default' }: ThemeProviderProps) {
  const [themeName, setThemeName] = useState<ThemeVariant>(initialTheme);
  const [theme, setThemeObj] = useState<Theme>(themes[initialTheme]);

  // Update theme when themeName changes
  useEffect(() => {
    const newTheme = themes[themeName];
    if (newTheme) {
      setThemeObj(newTheme);
      applyThemeToDOM(newTheme);
    }
  }, [themeName]);

  // Apply theme on initial mount
  useEffect(() => {
    applyThemeToDOM(theme);
  }, [theme]);

  const value: ThemeContextType = {
    theme,
    themeName,
    setTheme: setThemeName,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/**
 * Custom hook to access theme context
 *
 * @throws Error if used outside of ThemeProvider
 */
export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

/**
 * Apply theme CSS variables to the document root
 *
 * This function converts the theme object to CSS custom properties
 * and applies them to the :root element for use throughout the app.
 */
function applyThemeToDOM(theme: Theme): void {
  if (typeof document === 'undefined') return; // SSR guard

  const root = document.documentElement;

  // Apply color variables
  Object.entries(theme.colors).forEach(([key, value]) => {
    const cssVarName = `--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
    root.style.setProperty(cssVarName, value);
  });

  // Apply typography variables
  root.style.setProperty('--font-heading', theme.typography.fontFamily.heading);
  root.style.setProperty('--font-body', theme.typography.fontFamily.body);
  if (theme.typography.fontFamily.mono) {
    root.style.setProperty('--font-mono', theme.typography.fontFamily.mono);
  }
  root.style.setProperty('--typography-scale', theme.typography.scale.toString());

  // Apply border radius variables
  root.style.setProperty('--radius', theme.borderRadius.base);
  root.style.setProperty('--radius-lg', theme.borderRadius.lg);
  root.style.setProperty('--radius-xl', theme.borderRadius.xl);
  root.style.setProperty('--radius-full', theme.borderRadius.full);

  // Apply animation variables
  root.style.setProperty('--duration-fast', `${theme.animations.duration.fast}ms`);
  root.style.setProperty('--duration-normal', `${theme.animations.duration.normal}ms`);
  root.style.setProperty('--duration-slow', `${theme.animations.duration.slow}ms`);
  root.style.setProperty('--easing', theme.animations.easing);
}
