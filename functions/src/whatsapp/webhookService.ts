import crypto from "crypto";
import { db } from "../services/firebaseServer";
import { dispatchManager } from "./dispatchManager";
import { messageMapper } from "./messageMapper";

export const webhookService = {
  verifySignature(payload: string, signatureHeader: string): boolean {
    const appSecret = process.env.WHATSAPP_APP_SECRET;
    if (!appSecret || !signatureHeader) return true; // Allow if not configured

    const expectedSignature = crypto
      .createHmac("sha256", appSecret)
      .update(payload, "utf8")
      .digest("hex");

    const expectedHeader = `sha256=${expectedSignature}`;
    try {
      return crypto.timingSafeEqual(Buffer.from(signatureHeader), Buffer.from(expectedHeader));
    } catch {
      return false;
    }
  },

  async processWebhook(body: any) {
    if (body.object !== "whatsapp_business_account") return;

    for (const entry of body.entry ?? []) {
      for (const change of entry.changes ?? []) {
        const value = change.value;

        // Incoming messages
        for (const message of value.messages ?? []) {
          // Quick reply button — "Job Done"
          if (message.type === "button" && message.button?.text === "Job Done") {
            const originalMessageId = message.context?.id;
            if (originalMessageId) {
              console.log(`✅ Job Done received for message ${originalMessageId}`);
              await dispatchManager.handleJobDone(originalMessageId);
            }
          }

          // Interactive button reply (newer API format)
          if (
            message.type === "interactive" &&
            message.interactive?.type === "button_reply" &&
            message.interactive.button_reply?.title === "Job Done"
          ) {
            const originalMessageId = message.context?.id;
            if (originalMessageId) {
              console.log(`✅ Job Done (interactive) for message ${originalMessageId}`);
              await dispatchManager.handleJobDone(originalMessageId);
            }
          }
        }

        // Delivery/read status updates → update complaint timeline
        for (const status of value.statuses ?? []) {
          console.log(`📬 Message ${status.id} → ${status.status}`);

          if (status.status === "delivered" || status.status === "read") {
            const mapping = await messageMapper.getMapping(status.id);
            if (!mapping) continue;

            const statusName = status.status === "delivered" ? "WhatsApp Delivered" : "WhatsApp Read";
            const complaintRef = db.collection("complaints").doc(mapping.complaintId);
            const snap = await complaintRef.get();

            if (snap.exists) {
              const data = snap.data()!;
              const timeline = data.timeline || [];
              if (!timeline.some((t: any) => t.status === statusName)) {
                await complaintRef.update({
                  timeline: [...timeline, { status: statusName, timestamp: new Date().toISOString() }]
                });
              }
            }
          }
        }
      }
    }
  }
};
