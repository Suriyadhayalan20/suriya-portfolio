import { NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";
import { z } from "zod";

export const runtime = "nodejs";

const OWNER_EMAIL = "suriyadhayalan2001@gmail.com";

// Check the form on the server too: the browser check can be skipped.
const ContactSchema = z.object({
    name: z.string().trim().min(1).max(100),
    email: z.string().trim().email().max(200),
    subject: z.string().trim().max(200).optional().default(""),
    message: z.string().trim().min(1).max(5000),
});

// Stop people from putting HTML or scripts into the emails.
const escapeHtml = (text: string) =>
    text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

// Subjects are one line: remove line breaks.
const oneLine = (text: string) => text.replace(/[\r\n]+/g, " ");

export async function POST(req: Request) {
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
    }

    const parsed = ContactSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            { success: false, error: "Please fill in your name, a valid email and a message." },
            { status: 400 }
        );
    }

    const apiKey = process.env.SENDGRID_API_KEY;
    if (!apiKey) {
        console.error("SENDGRID_API_KEY is not set");
        return NextResponse.json({ success: false }, { status: 500 });
    }

    const { name, email, subject, message } = parsed.data;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

    try {
        sgMail.setApiKey(apiKey);

        // 1. Email to me (new message notification)
        await sgMail.send({
            to: OWNER_EMAIL,
            from: OWNER_EMAIL,
            replyTo: email,
            subject: oneLine(subject) || `New contact message from ${oneLine(name)}`,
            html: `
        <h3>New Contact Message</h3>
        <p><b>Name:</b> ${safeName}</p>
        <p><b>Email:</b> ${safeEmail}</p>
        <p><b>Message:</b><br/>${safeMessage}</p>
      `,
        });

        // 2. Short thank-you email to the sender.
        // It does not repeat their message, so the form cannot be used to send any text to anyone.
        await sgMail.send({
            to: email,
            from: OWNER_EMAIL,
            subject: "Thanks for your message",
            html: `
    <div style="font-family:Arial, sans-serif; line-height:1.6; color:#333">
      <h2 style="color:#6C63FF;">Hi ${safeName},</h2>
      <p>Thank you for reaching out through my portfolio website.</p>
      <p>I have received your message and will get back to you soon.</p>
      <p>Meanwhile, feel free to look at my work:</p>
      <a href="https://suriyadhayalan-portfolio.vercel.app/"
         style="display:inline-block; padding:10px 15px; background:#6C63FF; color:white; text-decoration:none; border-radius:5px;">
         Visit My Portfolio
      </a>
      <br/><br/>
      <p>Regards,<br/><b>Suriya Dhayalan</b></p>
    </div>
  `,
        });

        return NextResponse.json({ success: true });
    } catch (error: unknown) {
        const err = error as { response?: { body?: unknown } };
        console.error("SENDGRID ERROR:", err?.response?.body || error);
        return NextResponse.json({ success: false }, { status: 500 });
    }
}
