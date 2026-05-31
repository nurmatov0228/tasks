import { http } from "./http";

export type AdminNotification = {
  _id: string;
  title: string;
  message: string;
  feedbackId?: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
};

type NotificationsResponse = {
  data: AdminNotification[];
};

export const getAdminNotifications = async (): Promise<{
  notifications: AdminNotification[];
  total: number;
}> => {
  // backend returns plain array OR { data: [...] }
  const res = await http.get<NotificationsResponse | AdminNotification[]>(
    "/admin/notifications"
  );

  const raw = res.data;

  const notifications = Array.isArray(raw) ? raw : raw.data;

  return {
    notifications,
    total: notifications.length,
  };
};

export const markNotificationRead = async (notificationId: string) => {
  const { data } = await http.patch(
    `/admin/notifications/${notificationId}/read`
  );
  return data;
};

export const markAllNotificationsRead = async () => {
  const { data } = await http.patch("/admin/notifications/read-all");
  return data;
};
