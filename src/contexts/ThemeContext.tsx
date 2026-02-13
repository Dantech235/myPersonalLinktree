import React, { useEffect, useState, createContext, useContext } from 'react';
import { Theme } from '../types';
interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
export function ThemeProvider({ children }: {children: React.ReactNode;}) {
  const [theme, setTheme] = useState<Theme>('light');
  useEffect(() => {
    // Apply theme class to body
    document.body.className = `theme-${theme}`;
  }, [theme]);
  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme
      }}>

      {children}
    </ThemeContext.Provider>);

}
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}