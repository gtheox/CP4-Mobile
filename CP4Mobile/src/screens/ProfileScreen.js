// src/screens/ProfileScreen.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { fetchQuotes } from "../services/api";
import { useAuth } from "../contexts/AuthContext";
import i18n from "../i18n";

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const { data, refetch, isFetching } = useQuery({
    queryKey: ["quotes"],
    queryFn: fetchQuotes,
    refetchOnWindowFocus: false,
  });

  // Seleciona frase aleatória
  const quote =
    data && data.length > 0
      ? data[Math.floor(Math.random() * data.length)]
      : null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{i18n.t("profile")}</Text>

      {user && (
        <Text style={styles.email}>
          {i18n.t("email")}: {user.email}
        </Text>
      )}

      <View style={styles.quoteBox}>
        {isFetching ? (
          <Text style={styles.quote}>⏳ Carregando frase...</Text>
        ) : (
          <>
            <Text style={styles.quote}>
              "{quote?.text}"
            </Text>
            <Text style={styles.author}>
              - {quote?.author || "Desconhecido"}
            </Text>
          </>
        )}
      </View>

      <TouchableOpacity style={styles.button} onPress={() => refetch()}>
        <Text style={styles.buttonText}>🔄 Nova frase</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.logout]}
        onPress={logout}
      >
        <Text style={styles.buttonText}>{i18n.t("logout")}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  email: { fontSize: 16, marginBottom: 20 },
  quoteBox: {
    padding: 20,
    borderRadius: 8,
    backgroundColor: "#f5f5f5",
    marginBottom: 20,
    alignItems: "center",
  },
  quote: { fontSize: 16, fontStyle: "italic", textAlign: "center", marginBottom: 10 },
  author: { fontSize: 14, color: "gray" },
  button: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    width: "80%",
    alignItems: "center",
  },
  logout: { backgroundColor: "#dc3545" },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
