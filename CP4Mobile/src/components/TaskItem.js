// src/components/TaskItem.js
import React from "react";
import { View, StyleSheet } from "react-native";
import { Checkbox, IconButton, Text } from "react-native-paper";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <View style={styles.item}>
      <Checkbox
        status={task.done ? "checked" : "unchecked"}
        onPress={onToggle}
      />
      <View style={styles.info}>
        <Text style={styles.title}>{task.title}</Text>
        {task.description ? (
          <Text style={styles.desc}>{task.description}</Text>
        ) : null}
      </View>
      <IconButton icon="delete" onPress={onDelete} />
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    marginVertical: 5,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  desc: {
    fontSize: 14,
    color: "#555",
  },
});
