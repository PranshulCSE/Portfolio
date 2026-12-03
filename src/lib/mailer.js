import nodemailer from "nodemailer";

export function isMailerConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function createTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const host =
    process.env.SMTP_HOST ||
    (user && user.toLowerCase().endsWith("@gmail.com") ? "smtp.gmail.com" : "");
  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;

  if (!host || !user || !pass) {
    throw new Error(
      "Nodemailer SMTP is not configured. Add SMTP_HOST, SMTP_USER, and SMTP_PASS to .env.local."
    );
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

export async function sendContactEmails({
  name,
  email,
  subject,
  message,
  ownerEmail,
}) {
  const transporter = createTransporter();
  const fromAddress =
    process.env.SMTP_FROM || `Pranshul Portfolio <${process.env.SMTP_USER}>`;
  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL || ownerEmail || process.env.SMTP_USER;

  const safeSubject = (subject || "").trim() || "Portfolio Contact Inquiry";

  // 1. Auto-reply to the visitor
  const autoReplyPromise = transporter.sendMail({
    from: fromAddress,
    to: email,
    subject: `Greetings from Pranshul — Re: ${safeSubject}`,
    text: [
      `Hi ${name},`,
      "",
      "Greetings from Pranshul! I am a little bit busy right now, I will get back to you soon.",
      "",
      "Here is a copy of your message:",
      `Subject: ${safeSubject}`,
      message,
      "",
      "Best regards,",
      "Pranshul",
    ].join("\n"),
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#07080c; color:#f4f5f7; padding:28px; border-radius:10px; border:1px solid #232530; max-width:600px;">
        <p style="font-family:monospace; color:#38bdf8; font-size:12px; letter-spacing:2px; margin:0 0 12px;">// AUTO_RESPONSE.SYS</p>
        <h2 style="margin:0 0 14px; color:#ffffff; font-size:20px;">Hi ${escapeHtml(name)},</h2>
        <p style="margin:0 0 16px; line-height:1.6; color:#e2e8f0; font-size:15px;">
          Greetings from <strong>Pranshul</strong>! I am a little bit busy right now, I will get back to you soon.
        </p>
        <div style="background:#0d1018; border-left:3px solid #ff1e38; padding:12px 16px; margin:18px 0; border-radius:4px;">
          <p style="margin:0 0 6px; font-family:monospace; font-size:11px; color:#94a3b8;">YOUR MESSAGE (${escapeHtml(safeSubject)}):</p>
          <p style="margin:0; white-space:pre-wrap; color:#cbd5e1; font-size:14px; line-height:1.5;">${escapeHtml(message)}</p>
        </div>
        <p style="margin:18px 0 0; color:#94a3b8; font-size:13px;">Best regards,<br /><strong style="color:#ffffff;">Pranshul</strong></p>
      </div>
    `,
  });

  // 2. Notification email to Pranshul with the visitor's details & query
  const ownerNotifyPromise = transporter.sendMail({
    from: fromAddress,
    to: receiverEmail,
    replyTo: `${name} <${email}>`,
    subject: `New Portfolio Message from ${name}: ${safeSubject}`,
    text: [
      `You got a new message from ${name} (${email}) on your portfolio:`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${safeSubject}`,
      "",
      "Message:",
      message,
    ].join("\n"),
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#07080c; color:#f4f5f7; padding:28px; border-radius:10px; border:1px solid #232530; max-width:600px;">
        <p style="font-family:monospace; color:#ff1e38; font-size:12px; letter-spacing:2px; margin:0 0 12px;">// NEW_CONTACT_MESSAGE</p>
        <h2 style="margin:0 0 16px; color:#ffffff; font-size:20px;">You got a message from ${escapeHtml(name)}</h2>
        <table style="width:100%; border-collapse:collapse; margin-bottom:16px; font-size:14px;">
          <tr>
            <td style="padding:6px 0; color:#94a3b8; width:90px;"><strong>From:</strong></td>
            <td style="padding:6px 0; color:#ffffff;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding:6px 0; color:#94a3b8;"><strong>Email:</strong></td>
            <td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#38bdf8;">${escapeHtml(email)}</a></td>
          </tr>
          <tr>
            <td style="padding:6px 0; color:#94a3b8;"><strong>Subject:</strong></td>
            <td style="padding:6px 0; color:#ffffff;">${escapeHtml(safeSubject)}</td>
          </tr>
        </table>
        <div style="background:#0d1018; border:1px solid #232530; border-left:3px solid #38bdf8; padding:14px 16px; border-radius:4px;">
          <p style="margin:0; white-space:pre-wrap; color:#e2e8f0; font-size:14px; line-height:1.6;">${escapeHtml(message)}</p>
        </div>
      </div>
    `,
  });

  const results = await Promise.allSettled([autoReplyPromise, ownerNotifyPromise]);
  const errors = results
    .filter((r) => r.status === "rejected")
    .map((r) => r.reason?.message || String(r.reason));

  return {
    autoReplySent: results[0].status === "fulfilled",
    ownerNotified: results[1].status === "fulfilled",
    errors,
  };
}
