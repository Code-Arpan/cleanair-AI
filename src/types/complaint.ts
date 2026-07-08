export type PriorityLevel = "Critical" | "High" | "Medium" | "Low";

export interface LocationData {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface Complaint {
  id: string;
  title?: string;
  description: string;
  category: string;
  imageUrl?: string;
  status: "Reported" | "Investigating" | "Resolved";
  priority?: PriorityLevel;
  priorityReason?: string;
  location: LocationData;
  createdBy: string;
  createdAt: string; // ISO date string or timestamp
  updatedAt: string;
  upvotes: number;
  assignedDepartment?: string;
  recommendedVehicle?: string;
  assignedOfficer?: string;
  aiSummary?: string;
  duplicateOf?: string;
  timeline: TimelineEvent[];
  verified: boolean;
}

export interface TimelineEvent {
  status: string;
  timestamp: string;
  notes?: string;
}
