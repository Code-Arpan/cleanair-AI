import { db } from "@/src/services/firebase/firestore";
import { collection, doc, setDoc, updateDoc, getDoc, getDocs, query, where } from "firebase/firestore";
import { Dispatch, DispatchTimelineEvent } from "@/src/types/dispatch";
import { TimelineEvent } from "@/src/types/complaint";

/** Strip undefined values from an object so Firestore doesn't reject them */
const sanitize = <T extends object>(obj: T): T =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as T;

export const dispatchService = {
  /**
   * Send WhatsApp dispatch via server.
   * Template params: {{1}} Job#, {{2}} Priority, {{3}} Issue, {{4}} Location, {{5}} Reported
   */
  createDispatch: async (
    complaintId: string,
    department: string,
    vehicle: string,
    officerId: string,
    recipientPhone?: string
  ): Promise<{ dispatchId: string; messageId: string; recipient: string }> => {
    const response = await fetch("/api/dispatch/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ complaintId, department, vehicle, officerId, recipientPhone })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({ error: "Server error" }));
      throw new Error(err.error || "Failed to dispatch via API");
    }

    const data = await response.json();
    return {
      dispatchId: data.dispatchId ?? "",
      messageId: data.messageId ?? "",
      recipient: data.recipient ?? recipientPhone ?? ""
    };
  },

  updateDispatchStatus: async (
    complaintId: string,
    status: Dispatch["status"],
    officerId: string,
    notes?: string
  ) => {
    const dispatchesRef = collection(db, "dispatches");
    const q = query(dispatchesRef, where("complaintId", "==", complaintId));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) throw new Error("Dispatch not found for complaint: " + complaintId);
    const dispatchDoc = querySnapshot.docs[0];
    const dispatchRef = doc(db, "dispatches", dispatchDoc.id);
    const data = dispatchDoc.data() as Dispatch;

    const now = new Date().toISOString();
    const newEvent = sanitize<DispatchTimelineEvent>({ status, timestamp: now, officerId, notes } as DispatchTimelineEvent);

    // Sanitize existing timeline entries (may have been written with undefined fields)
    const existingTimeline = (data.timeline ?? []).map(sanitize);

    await updateDoc(dispatchRef, {
      status,
      updatedAt: now,
      timeline: [...existingTimeline, newEvent]
    });

    // Mirror to complaint
    const complaintRef = doc(db, "complaints", complaintId);
    const compSnap = await getDoc(complaintRef);
    const currentTimeline = (compSnap.exists() ? compSnap.data().timeline ?? [] : []).map(sanitize);
    const newComplaintEvent = sanitize<TimelineEvent>({ status, timestamp: now, notes } as TimelineEvent);

    await updateDoc(complaintRef, {
      status,
      updatedAt: now,
      timeline: [...currentTimeline, newComplaintEvent]
    });
  }
};
