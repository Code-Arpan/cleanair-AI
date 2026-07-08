export const whatsappService = {
  async sendDispatchTemplate(
    recipientNumber: string,
    complaintId: string,
    priority: string,
    title: string,
    locationStr: string,
    reportedTime: string,
    latitude: string,
    longitude: string
  ) {
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    const token = process.env.WHATSAPP_TOKEN;
    const templateName = process.env.WHATSAPP_TEMPLATE_NAME || "job_dispatch_v1";

    if (!phoneNumberId || !token) {
      console.warn("WhatsApp credentials missing. Running in mock mode.");
      return { messageId: "mock_" + Date.now(), apiResponse: null };
    }

    const url = `https://graph.facebook.com/v20.0/${phoneNumberId}/messages`;

    // Template structure matches approved template:
    //   Body: {{1}}=Job#, {{2}}=Priority, {{3}}=Issue, {{4}}=Location, {{5}}=Reported
    //   Button[0]: "Job Done"    — quick_reply (no params needed)
    //   Button[1]: "View Location" — url (dynamic suffix: lat,lng)
    const payload = {
      messaging_product: "whatsapp",
      to: recipientNumber,
      type: "template",
      template: {
        name: templateName,
        language: { code: "en" },
        components: [
          {
            type: "body",
            parameters: [
              { type: "text", text: complaintId },
              { type: "text", text: priority },
              { type: "text", text: title },
              { type: "text", text: locationStr },
              { type: "text", text: reportedTime }
            ]
          },
          {
            type: "button",
            sub_type: "url",
            index: "1",           // "View Location" button (index 1)
            parameters: [
              { type: "text", text: `${latitude},${longitude}` }
            ]
          }
          // "Job Done" (index 0) is a static quick_reply — no parameters needed
        ]
      }
    };

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const apiResponse = await response.json();

    if (!response.ok) {
      console.error("WhatsApp API Error:", JSON.stringify(apiResponse));
      throw new Error(
        apiResponse?.error?.message || `WhatsApp API failed: ${response.status}`
      );
    }

    const messageId = apiResponse.messages?.[0]?.id ?? "unknown_" + Date.now();
    return { messageId, apiResponse };
  }
};
