import { create } from "zustand";
import {
  getAdminNotifications,
  markAllNotificationsRead,
  markNotificationRead,
  type AdminNotification,
} from "../lib/api/notifications.api";

type NotificationsState = {
  notifications: AdminNotification[];
  loading: boolean;
  total: number;
  unreadCount: number;

  fetchNotifications: () => Promise<void>;
  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
};

export const useNotificationsStore = create<NotificationsState>((set, get) => ({
  notifications: [],
  loading: false,
  total: 0,
  unreadCount: 0,

  fetchNotifications: async () => {
    try {
      set({ loading: true });

      const { notifications, total } = await getAdminNotifications();

      const unreadCount = notifications.filter((n) => !n.isRead).length;

      set({ notifications, total, unreadCount });
    } finally {
      set({ loading: false });
    }
  },

  markAsRead: async (notificationId) => {
    const prev = get().notifications;

    // optimistic update
    const next = prev.map((n) =>
      n._id === notificationId ? { ...n, isRead: true } : n
    );

    set({
      notifications: next,
      unreadCount: next.filter((n) => !n.isRead).length,
    });

    try {
      await markNotificationRead(notificationId);
    } catch (e) {
      // rollback
      set({
        notifications: prev,
        unreadCount: prev.filter((n) => !n.isRead).length,
      });
      throw e;
    }
  },

  markAllAsRead: async () => {
    const prev = get().notifications;

    // optimistic update
    const next = prev.map((n) => ({ ...n, isRead: true }));

    set({
      notifications: next,
      unreadCount: 0,
    });

    try {
      await markAllNotificationsRead();
    } catch (e) {
      // rollback
      set({
        notifications: prev,
        unreadCount: prev.filter((n) => !n.isRead).length,
      });
      throw e;
    }
  },
}));
