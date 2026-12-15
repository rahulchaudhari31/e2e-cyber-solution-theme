import { randomUUID } from "node:crypto";
import { saveLead } from "../utils/leadStore.js";
import { sendContactEmails } from "../utils/mailer.js";

export async function submitContact(req, res, next) {
  const { name, email, phone = "", service, message } = req.body;
  const lead = {
    id: randomUUID(),
    submittedAt: new Date().toISOString(),
    name,
    email,
    phone,
    service,
    message,
  };

  try {
    await saveLead(lead);
  } catch (error) {
    return next(error);
  }

  try {
    await sendContactEmails(lead);
    return res.status(200).json({
      ok: true,
      message: "Thanks for getting in touch. We will reply to you shortly.",
    });
  } catch (error) {
    console.error("[contact] Submission saved, but email delivery failed:", error);
    return res.status(202).json({
      ok: true,
      emailDelivery: "failed",
      message:
        "Your message has been saved, but email delivery is temporarily unavailable. We will follow up as soon as possible.",
    });
  }
}
