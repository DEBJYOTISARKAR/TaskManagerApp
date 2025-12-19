import {lightColors, darkColors} from './colors';

export const LightTheme = {
  mode: 'light',
  colors: lightColors,
};

export const DarkTheme = {
  mode: 'dark',
  colors: darkColors,
};

export type AppTheme = typeof LightTheme;
