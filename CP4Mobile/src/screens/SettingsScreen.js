// src/screens/SettingsScreen.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useTheme } from "../contexts/ThemeContext";
import { lightTheme, darkTheme } from "../utils/theme";
import { useLanguage } from "../contexts/LanguageContext";
import i18n from "../i18n";

export default function SettingsScreen() {
  const { theme, toggleTheme } = useTheme();
  const { language, changeLanguage } = useLanguage();
  const colors = theme === "light" ? lightTheme : darkTheme;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.text, { color: colors.text }]}>
        {i18n.t("theme")}: {theme === "light" ? "☀️" : "🌙"}
      </Text>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={toggleTheme}
      >
        <Text style={{ color: colors.text, fontWeight: "bold" }}>
          {i18n.t("theme")}
        </Text>
      </TouchableOpacity>

      <Text style={[styles.text, { color: colors.text, marginTop: 30 }]}>
        {i18n.t("language")}: {language.toUpperCase()}
      </Text>
      <View style={{ flexDirection: "row", marginTop: 10 }}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary, marginRight: 10 }]}
          onPress={() => changeLanguage("pt")}
        >
          <Text style={{ color: colors.text }}>Português</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={() => changeLanguage("en")}
        >
          <Text style={{ color: colors.text }}>English</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18, marginBottom: 20 },
  button: { padding: 12, borderRadius: 8 },
});
