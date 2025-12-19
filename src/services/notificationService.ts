import notifee, {
  AndroidImportance,
  TimestampTrigger,
  TriggerType,
} from '@notifee/react-native';

export const createNotificationChannel = async () => {
  await notifee.createChannel({
    id: 'tasks',
    name: 'Task Reminders',
    importance: AndroidImportance.HIGH,
  });
};

export const scheduleTaskReminder = async (
  title: string,
  body: string,
  timestamp: number,
) => {
  const trigger: TimestampTrigger = {
    type: TriggerType.TIMESTAMP,
    timestamp,
  };

  await notifee.createTriggerNotification(
    {
      title,
      body,
      android: {
        channelId: 'tasks',
      },
    },
    trigger,
  );
};

export const cancelAllReminders = async () => {
  await notifee.cancelAllNotifications();
};
