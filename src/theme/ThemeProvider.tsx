import React, {useEffect, useState} from 'react';
import {Appearance} from 'react-native';
import {ThemeContext} from './ThemeContext';
import {LightTheme, DarkTheme} from './themes';

export const ThemeProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const systemScheme = Appearance.getColorScheme();
  const [theme, setTheme] = useState(
    systemScheme === 'dark' ? DarkTheme : LightTheme,
  );

  useEffect(() => {
    const listener = Appearance.addChangeListener(({colorScheme}) => {
      setTheme(colorScheme === 'dark' ? DarkTheme : LightTheme);
    });

    return () => listener.remove();
  }, []);

  const toggleTheme = () => {
    setTheme(prev => (prev.mode === 'light' ? DarkTheme : LightTheme));
  };

  return (
    <ThemeContext.Provider value={{theme, toggleTheme}}>
      {children}
    </ThemeContext.Provider>
  );
};
