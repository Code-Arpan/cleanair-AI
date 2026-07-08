export const mockCitizenData = {
  user: {
    location: "Kalyani, West Bengal",
    aqi: 85,
    language: "English"
  },
  alerts: [
    { id: "1", type: "warning", message: "Moderate AQI today. Sensitive groups should limit prolonged outdoor exertion.", time: "2h ago" },
    { id: "2", type: "danger", message: "Reported open waste burning 2km away. Avoid Sector 5 area.", time: "5h ago" }
  ],
  stats: {
    aqi: 85,
    aqiCategory: "Moderate",
    temperature: 32,
    windSpeed: 14,
    humidity: 65,
    activeReports: 12
  },
  nearbyReports: [
    { id: "R-101", title: "Open Garbage Burning", category: "Air Pollution", priority: "High", distance: "1.2 km", upvotes: 24, status: "Investigating", time: "2 hours ago" },
    { id: "R-102", title: "Construction Dust", category: "Air Pollution", priority: "Medium", distance: "2.5 km", upvotes: 15, status: "Received", time: "4 hours ago" },
    { id: "R-103", title: "Industrial Emissions", category: "Industrial", priority: "High", distance: "4.1 km", upvotes: 42, status: "Resolved", time: "1 day ago" }
  ],
  activityFeed: [
    { id: "A-1", text: "Your report 'Illegal Dumping' was updated to Investigating.", time: "1 hour ago", icon: "bell" },
    { id: "A-2", text: "Municipality resolved 3 open burning cases in your sector.", time: "3 hours ago", icon: "check" },
    { id: "A-3", text: "Air quality improved from Poor to Moderate.", time: "5 hours ago", icon: "leaf" }
  ],
  myReports: [
    { id: "MR-1", title: "Illegal Dumping Site", date: "Oct 12, 2026", status: "Investigating" },
    { id: "MR-2", title: "Heavy Vehicle Emissions", date: "Oct 05, 2026", status: "Resolved" }
  ]
};

export const mockNotifications = [
  { id: "N-1", title: "Status Update", message: "Your report R-101 is now under investigation.", read: false, time: "1 hour ago" },
  { id: "N-2", title: "Health Advisory", message: "AQI is Moderate. No severe restrictions.", read: false, time: "3 hours ago" },
  { id: "N-3", title: "Welcome", message: "Welcome to CleanAir AI Citizen Portal.", read: true, time: "2 days ago" }
];
