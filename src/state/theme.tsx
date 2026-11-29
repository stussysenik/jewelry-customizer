import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { dark, light, type Palette } from '../theme/tokens';

type ThemeValue = {
  palette: Palette;
  scheme: 'light' | 'dark';
  toggle: () => void;
};

const ThemeContext = createContext<ThemeValue | null>(null);

/** Light is the base; dark is the variant proved against it. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [scheme, setScheme] = useState<'light' | 'dark'>('light');
  const toggle = useCallback(() => {
    setScheme((current) => (current === 'light' ? 'dark' : 'light'));
  }, []);

  return (
    <ThemeContext.Provider value={{ palette: scheme === 'light' ? light : dark, scheme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeValue {
  const value = useContext(ThemeContext);
  if (!value) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return value;
}
