// src/services/notifications.js
import * as Notifications from "expo-notifications";

// Configuração inicial
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Agenda uma notificação
export async function scheduleTaskNotification(taskTitle, seconds = 10) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Lembrete de Tarefa",
      body: taskTitle,
    },
    trigger: { seconds },
  });
}
