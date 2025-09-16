// src/navigation/MainTab.js
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TaskListScreen from "../screens/TaskListScreen";
import TaskDetailScreen from "../screens/TaskDetailScreen";
import SettingsScreen from "../screens/SettingsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { MaterialIcons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();
const TaskStack = createNativeStackNavigator();

function TaskStackNavigator() {
  return (
    <TaskStack.Navigator>
      <TaskStack.Screen
        name="TaskList"
        component={TaskListScreen}
        options={{ title: "Tarefas" }}
      />
      <TaskStack.Screen
        name="TaskDetail"
        component={TaskDetailScreen}
        options={{ title: "Detalhes da Tarefa" }}
      />
    </TaskStack.Navigator>
  );
}

export default function MainTab() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === "Tarefas") iconName = "check-circle";
          else if (route.name === "Configurações") iconName = "settings";
          else if (route.name === "Perfil") iconName = "person";
          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Tarefas"
        component={TaskStackNavigator}
        options={{ headerShown: false }}
      />
      <Tab.Screen name="Configurações" component={SettingsScreen} />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
