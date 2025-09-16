// src/screens/TaskListScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { useAuth } from "../contexts/AuthContext";
import { db } from "../services/firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  updateDoc,
  doc,
} from "firebase/firestore";
import { MaterialIcons } from "@expo/vector-icons";

export default function TaskListScreen({ navigation }) {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "users", user.uid, "tasks"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTasks(tasksData);
    });

    return () => unsubscribe();
  }, [user]);

  const handleAddTask = async () => {
    if (!newTask.trim()) return;

    await addDoc(collection(db, "users", user.uid, "tasks"), {
      title: newTask,
      completed: false,
      createdAt: new Date(),
    });

    setNewTask("");
  };

  const toggleTask = async (task) => {
    const ref = doc(db, "users", user.uid, "tasks", task.id);
    await updateDoc(ref, { completed: !task.completed });
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.taskItem}
      onPress={() => navigation.navigate("TaskDetail", { task: item })}
    >
      <Text style={[styles.taskText, item.completed && styles.completed]}>
        {item.title}
      </Text>
      <TouchableOpacity onPress={() => toggleTask(item)}>
        <MaterialIcons
          name={item.completed ? "check-box" : "check-box-outline-blank"}
          size={24}
          color={item.completed ? "green" : "gray"}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minhas Tarefas</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nova tarefa..."
          value={newTask}
          onChangeText={setNewTask}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddTask}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>Nenhuma tarefa ainda</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  inputContainer: { flexDirection: "row", marginBottom: 20 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
  },
  addButton: {
    backgroundColor: "#28a745",
    marginLeft: 10,
    borderRadius: 8,
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  addButtonText: { fontSize: 20, fontWeight: "bold", color: "#fff" },
  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  taskText: { fontSize: 16 },
  completed: { textDecorationLine: "line-through", color: "gray" },
  empty: { textAlign: "center", marginTop: 20, color: "gray" },
});
