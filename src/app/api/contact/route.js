import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import ContactMessage from "@/models/ContactMessage";
import Profile from "@/models/Profile";
import { isMailerConfigured, sendContactEmails } from "@/lib/mailer";

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const subject = String(body?.subject || "").trim();
    const message = String(body?.message || "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    await dbConnect();
    await ContactMessage.create({ name, email, subject, message });

    let emailStatus = {
      configured: isMailerConfigured(),
      autoReplySent: false,
      ownerNotified: false,
    };

    if (emailStatus.configured) {
      try {
        const profile = await Profile.findOne({}, { email: 1 }).lean();
        const result = await sendContactEmails({
          name,
          email,
          subject,
          message,
          ownerEmail: profile?.email || "threjapranshul@gmail.com",
        });
        emailStatus = {
          configured: true,
          autoReplySent: result.autoReplySent,
          ownerNotified: result.ownerNotified,
        };
        if (result.errors.length > 0) {
          console.error("[POST /api/contact] Mailer partial errors:", result.errors);
        }
      } catch (mailErr) {
        console.error("[POST /api/contact] Mailer error:", mailErr);
      }
    } else {
      console.warn("[POST /api/contact] SMTP_USER/SMTP_PASS not set — skipped Nodemailer.");
    }

    return NextResponse.json({ ok: true, emailStatus });
  } catch (err) {
    console.error("[POST /api/contact]", err);
    return NextResponse.json(
      { error: "Could not send your message. Please try again." },
      { status: 500 }
    );
  }
}
