import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// Handle notifications when received
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// Request permission for notifications
export const requestNotifPermissions = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === "granted";
};

// Schedule a reminder notification using a Date object
export const scheduleReminder = async (
  postId: string,
  title: string,
  fireDate: Date
) => {
  return Notifications.scheduleNotificationAsync({
    content: {
      title: "Reminder",
      body: title,
      data: { postId },
    },
    // Use DateTriggerInput for proper TypeScript typing
    trigger: {
      // `type: 'date'` is optional, TypeScript now infers it
      date: fireDate,
    } as Notifications.DateTriggerInput,
  });
};

// Listen for notification responses
export const addResponseListener = (cb: (postId: string) => void) => {
  return Notifications.addNotificationResponseReceivedListener((resp) => {
    const postId = resp.notification.request.content.data?.postId as
      | string
      | undefined;
    if (postId) cb(postId);
  });
};
