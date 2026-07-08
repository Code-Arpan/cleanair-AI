import { db } from "../services/firebaseServer";

export const messageMapper = {
  async saveMapping(messageId: string, complaintId: string, dispatchId: string) {
    await db.collection("whatsapp_mappings").doc(messageId).set({
      messageId,
      complaintId,
      dispatchId,
      createdAt: new Date().toISOString()
    });
  },

  async getMapping(messageId: string): Promise<{ complaintId: string; dispatchId: string } | null> {
    const snap = await db.collection("whatsapp_mappings").doc(messageId).get();
    if (!snap.exists) return null;
    return snap.data() as { complaintId: string; dispatchId: string };
  }
};
