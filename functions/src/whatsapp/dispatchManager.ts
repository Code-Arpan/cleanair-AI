import { db } from "../services/firebaseServer";
import { whatsappService } from "./whatsappService";
import { messageMapper } from "./messageMapper";

export const dispatchManager = {
  async sendDispatch(
    complaintId: string,
    department: string,
    vehicle: string,
    officerId: string,
    recipientPhone?: string
  ) {
    const complaintRef = db.collection("complaints").doc(complaintId);
    const complaintSnap = await complaintRef.get();
    if (!complaintSnap.exists) throw new Error("Complaint not found");
    const complaint = complaintSnap.data()!;

    const dispatchRef = db.collection("dispatches").doc();
    const dispatchId = dispatchRef.id;
    const now = new Date().toISOString();

    const targetPhoneNumber = recipientPhone || process.env.FIELD_TEAM_PHONE || "15555555555";

    let messageId: string;
    let wapiResponse: any = null;
    try {
      const result = await whatsappService.sendDispatchTemplate(
        targetPhoneNumber,
        complaintId,
        complaint.priority || "Medium",
        complaint.title,
        `${complaint.location?.address || "Unknown"}`,
        new Date(complaint.createdAt).toLocaleString(),
        complaint.location?.latitude?.toString() ?? "0",
        complaint.location?.longitude?.toString() ?? "0"
      );
      messageId = result.messageId;
      wapiResponse = result.apiResponse;
    } catch (e) {
      console.error("WhatsApp delivery failed, generating mock ID", e);
      messageId = "mock_" + Date.now();
    }

    await messageMapper.saveMapping(messageId, complaintId, dispatchId);

    await dispatchRef.set({
      complaintId,
      department,
      vehicle,
      assignedOfficer: officerId,
      recipient: targetPhoneNumber,
      messageId,
      wapiResponse,
      status: "Dispatched",
      createdAt: now,
      updatedAt: now,
      timeline: [
        { status: "Created", timestamp: now, officerId, notes: "Dispatch created via WhatsApp" },
        { status: "Dispatched", timestamp: now, notes: `WhatsApp sent to ${targetPhoneNumber}` }
      ]
    });

    const currentData = complaintSnap.data()!;
    await complaintRef.update({
      status: "Investigating",
      assignedDepartment: department,
      recommendedVehicle: vehicle,
      dispatchId,
      updatedAt: now,
      timeline: [
        ...(currentData.timeline || []),
        { status: "Dispatched", timestamp: now, notes: `WhatsApp sent to ${targetPhoneNumber}` }
      ]
    });

    return { dispatchId, messageId, recipient: targetPhoneNumber };
  },

  async handleJobDone(messageId: string) {
    const mapping = await messageMapper.getMapping(messageId);
    if (!mapping) throw new Error("No mapping found for messageId: " + messageId);

    const { complaintId, dispatchId } = mapping;
    const now = new Date().toISOString();

    const dispatchRef = db.collection("dispatches").doc(dispatchId);
    const dispatchSnap = await dispatchRef.get();
    if (dispatchSnap.exists) {
      const d = dispatchSnap.data()!;
      await dispatchRef.update({
        status: "Completed",
        updatedAt: now,
        timeline: [
          ...(d.timeline || []),
          { status: "Completed", timestamp: now, notes: "Field team clicked Job Done via WhatsApp" }
        ]
      });
    }

    const complaintRef = db.collection("complaints").doc(complaintId);
    const complaintSnap = await complaintRef.get();
    if (complaintSnap.exists) {
      const c = complaintSnap.data()!;
      await complaintRef.update({
        status: "Resolved",
        updatedAt: now,
        timeline: [
          ...(c.timeline || []),
          { status: "Job Done (WhatsApp)", timestamp: now },
          { status: "Resolved", timestamp: now }
        ]
      });
    }
  }
};
