import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { composeEmail, recipientFor } from "./contact";

const line = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    // No line breaks, so a field cannot inject extra email headers or rows.
    .regex(/^[^\r\n]*$/);

export const contactSchema = z.object({
  audience: z.enum(["client", "vendor"]),
  name: line(100).min(1),
  email: z.email().max(255),
  phone: line(30),
  location: line(200),
  service: line(100),
  contactMethod: line(20),
  message: z.string().trim().min(1).max(1500),
});

// A cap across all visitors, kept in memory, to stop the mailbox being flooded.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 20;
let recent: number[] = [];

export const sendContact = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
    if (!SMTP_USER || !SMTP_PASS) throw new Error("SMTP_USER and SMTP_PASS are not set");

    const now = Date.now();
    recent = recent.filter((time) => now - time < WINDOW_MS);
    if (recent.length >= MAX_PER_WINDOW) throw new Error("Too many requests");
    recent.push(now);

    const { createTransport } = await import("nodemailer");
    const port = Number(SMTP_PORT || 465);
    const transport = createTransport({
      host: SMTP_HOST || "smtp.hostinger.com",
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 10_000,
      socketTimeout: 15_000,
    });
    const { subject, text } = composeEmail(data);
    await transport.sendMail({
      from: { name: "South Breeze website", address: SMTP_USER },
      to: recipientFor(data.audience),
      replyTo: { name: data.name, address: data.email },
      subject,
      text,
    });
  });
