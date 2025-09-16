// src/contexts/ThemeContext.js
import React, { createContext, useContext, useEffect, useState } from "react";
import { Appearance } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  // Carrega tema salvo no AsyncStorage ou usa padrão do sistema
  useEffect(() => {
    const loadTheme = async () => {
      const savedTheme = await AsyncStorage.getItem("@theme");
      if (savedTheme) {
        setTheme(savedTheme);
      } else {
        const colorScheme = Appearance.getColorScheme();
        setTheme(colorScheme || "light");
      }
    };
    loadTheme();
  }, []);

  // Troca tema e salva no AsyncStorage
  const toggleTheme = async () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    await AsyncStorage.setItem("@theme", newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
