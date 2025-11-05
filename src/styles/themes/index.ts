/**
 * Theme System Exports
 *
 * Central export point for all theme-related types and configurations.
 */

// Export type definitions
export type { Theme, ThemeRegistry, ThemeVariant } from './theme.types';

// Export theme configurations
export { defaultTheme } from './default';
export { elegantTheme } from './elegant';
export { modernTheme } from './modern';

// Export theme registry for easy access
import { defaultTheme } from './default';
import { elegantTheme } from './elegant';
import { modernTheme } from './modern';
import { ThemeRegistry } from './theme.types';

export const themes: ThemeRegistry = {
  default: defaultTheme,
  elegant: elegantTheme,
  modern: modernTheme,
};
