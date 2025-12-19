import React, {createContext, useContext} from 'react';
import {AppTheme, LightTheme} from './themes';

type ThemeContextType = {
  theme: AppTheme;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextType>({
  theme: LightTheme,
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);
