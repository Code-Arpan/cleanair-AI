import { mockNotifications } from "./mockCitizenData";

export const notificationService = {
  getNotifications: async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockNotifications;
  },
  markAsRead: async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return true;
  }
};
