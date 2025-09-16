// src/screens/TaskDetailScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useAuth } from "../contexts/AuthContext";
import { db } from "../services/firebase";
import { doc, updateDoc, deleteDoc } from "firebase/firestore";
import { scheduleTaskNotification } from "../services/notifications";

export default function TaskDetailScreen({ route, navigation }) {
  const { user } = useAuth();
  const { task } = route.params;

  const [title, setTitle] = useState(task.title);

  const handleUpdate = async () => {
    try {
      const ref = doc(db, "users", user.uid, "tasks", task.id);
      await updateDoc(ref, { title });
      Alert.alert("Sucesso", "Tarefa atualizada!");
      navigation.goBack();
    } catch (err) {
      Alert.alert("Erro", "Não foi possível atualizar a tarefa.");
    }
  };

  const handleDelete = async () => {
    try {
      const ref = doc(db, "users", user.uid, "tasks", task.id);
      await deleteDoc(ref);
      Alert.alert("Sucesso", "Tarefa excluída!");
      navigation.goBack();
    } catch (err) {
      Alert.alert("Erro", "Não foi possível excluir a tarefa.");
    }
  };

  const handleScheduleNotification = async () => {
    try {
      await scheduleTaskNotification(title, 5); // dispara em 5 segundos (exemplo)
      Alert.alert("Notificação agendada", "Você será lembrado dessa tarefa em 5 segundos.");
    } catch (err) {
      Alert.alert("Erro", "Não foi possível agendar a notificação.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Editar Tarefa</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      <TouchableOpacity style={styles.button} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.deleteButton]} onPress={handleDelete}>
        <Text style={styles.buttonText}>Excluir</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.notifyButton]}
        onPress={handleScheduleNotification}
      >
        <Text style={styles.buttonText}>Agendar Notificação</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  label: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 12,
  },
  deleteButton: { backgroundColor: "#dc3545" },
  notifyButton: { backgroundColor: "#28a745" },
  buttonText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});
