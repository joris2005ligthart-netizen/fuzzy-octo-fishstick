/**
 * useTheme Hook
 *
 * Re-export of the useTheme hook from the ThemeProvider for convenience.
 *
 * Usage:
 * ```tsx
 * import { useTheme } from '@/lib/hooks/use-theme';
 *
 * function MyComponent() {
 *   const { theme, themeName, setTheme } = useTheme();
 *
 *   return (
 *     <button onClick={() => setTheme('elegant')}>
 *       Current theme: {themeName}
 *     </button>
 *   );
 * }
 * ```
 */

export { useTheme } from '@/components/providers/theme-provider';
