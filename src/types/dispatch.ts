export type DispatchStatus = "Pending" | "Dispatched" | "Work In Progress" | "Completed" | "Verified" | "Resolved";

export interface DispatchTimelineEvent {
  status: DispatchStatus | "Created" | "Closed" | string;
  timestamp: string;
  officerId: string;
  notes?: string;
}

export interface Dispatch {
  id: string; // dispatchId
  complaintId: string;
  department: string;
  vehicle: string;
  assignedOfficer: string;
  recipient: string;
  status: DispatchStatus;
  createdAt: string;
  updatedAt: string;
  timeline: DispatchTimelineEvent[];
}
