import { useState, useEffect } from "react";
import { notificationService } from "../services/notificationService";
import { mockNotifications } from "../services/mockCitizenData";

export function useNotifications() {
  const [notifications, setNotifications] = useState<typeof mockNotifications>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    const fetchNotifications = async () => {
      try {
        const result = await notificationService.getNotifications();
        if (mounted) {
          setNotifications(result);
          setLoading(false);
        }
      } catch (err) {
        if (mounted) {
          setError(err as Error);
          setLoading(false);
        }
      }
    };

    fetchNotifications();
    return () => {
      mounted = false;
    };
  }, []);

  const markAsRead = async (id: string) => {
    try {
      await notificationService.markAsRead(id);
      setNotifications(prev => 
        prev.map(n => n.id === id ? { ...n, read: true } : n)
      );
    } catch (err) {
      console.error("Failed to mark notification as read", err);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return { notifications, loading, error, markAsRead, unreadCount };
}
