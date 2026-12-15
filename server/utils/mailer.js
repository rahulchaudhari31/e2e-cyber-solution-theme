import nodemailer from "nodemailer";
import { findService } from "../data/services.js";

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function createTransporter() {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("SMTP_HOST, SMTP_USER, and SMTP_PASS must be configured.");
  }

  const port = Number(process.env.SMTP_PORT || 587);
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

function emailLayout(content) {
  return `
    <div style="background:#f4f7f4;padding:32px 16px;font-family:Arial,sans-serif;color:#17221b">
      <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden">
        <div style="height:6px;background:linear-gradient(90deg,#f97316 0 50%,#16a34a 50% 100%)"></div>
        <div style="padding:28px 32px">
          <p style="margin:0 0 20px;color:#f97316;font-weight:bold;letter-spacing:1px">E2E CYBER SOLUTIONS</p>
          ${content}
        </div>
      </div>
    </div>`;
}

export async function sendContactEmails(lead) {
  const transporter = createTransporter();
  const safeName = escapeHtml(lead.name);
  const safeEmail = escapeHtml(lead.email);
  const safePhone = escapeHtml(lead.phone || "Not provided");
  const safeService = escapeHtml(findService(lead.service)?.title || lead.service);
  const safeMessage = escapeHtml(lead.message).replace(/\r?\n/g, "<br>");
  const mailFrom = process.env.SMTP_USER;
  const mailTo = process.env.MAIL_TO || "info@e2ecybersolutions.com";

  const notification = transporter.sendMail({
    from: mailFrom,
    to: mailTo,
    replyTo: lead.email,
    subject: "New website contact inquiry",
    text: [
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      `Phone: ${lead.phone || "Not provided"}`,
      `Service: ${findService(lead.service)?.title || lead.service}`,
      "",
      lead.message,
    ].join("\n"),
    html: emailLayout(`
      <h1 style="margin:0 0 20px;color:#17221b;font-size:24px">New contact inquiry</h1>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> <a style="color:#16a34a" href="mailto:${safeEmail}">${safeEmail}</a></p>
      <p><strong>Phone:</strong> ${safePhone}</p>
      <p><strong>Service:</strong> ${safeService}</p>
      <div style="margin-top:20px;padding:16px;background:#f4f7f4;border-left:4px solid #f97316">
        <strong>Message</strong><p style="margin-bottom:0">${safeMessage}</p>
      </div>
    `),
  });

  const confirmation = transporter.sendMail({
    from: mailFrom,
    to: lead.email,
    subject: "We received your message | E2E Cyber Solutions",
    text: `Hi ${lead.name},\n\nThanks for contacting E2E Cyber Solutions about ${findService(lead.service)?.title || lead.service}. We have received your message and will be in touch soon.\n\nE2E Cyber Solutions`,
    html: emailLayout(`
      <h1 style="margin:0 0 16px;color:#16a34a;font-size:24px">Thanks for reaching out, ${safeName}!</h1>
      <p>We have received your inquiry about <strong>${safeService}</strong> and will be in touch soon.</p>
      <p style="margin-top:28px;color:#657168">E2E Cyber Solutions</p>
    `),
  });

  const results = await Promise.allSettled([notification, confirmation]);
  const failures = results
    .filter((result) => result.status === "rejected")
    .map((result) => result.reason);
  if (failures.length) {
    throw new AggregateError(failures, "One or more contact emails could not be delivered.");
  }
}
