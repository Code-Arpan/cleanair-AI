import { mockCitizenData } from "./mockCitizenData";

export const dashboardService = {
  getDashboardData: async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockCitizenData;
  }
};
