import nodemailer from "nodemailer";
import Message from "../models/Message.js";
import asyncHandler from "../utils/asyncHandler.js";
import { createMockItem, isMockMode } from "../utils/mockStore.js";

const maybeSendEmail = async (payload) => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, ADMIN_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !ADMIN_EMAIL) return;

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: false,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({
    from: MAIL_FROM || SMTP_USER,
    to: ADMIN_EMAIL,
    subject: `New portfolio contact: ${payload.subject}`,
    html: `<h2>New Portfolio Message</h2><p><strong>Name:</strong> ${payload.name}</p><p><strong>Email:</strong> ${payload.email}</p><p><strong>Subject:</strong> ${payload.subject}</p><p>${payload.message}</p>`,
  });
};

export const createMessage = asyncHandler(async (req, res) => {
  const message = isMockMode() ? createMockItem("messages", { ...req.body, status: "new" }) : await Message.create(req.body);
  await maybeSendEmail(req.body);
  res.status(201).json({ success: true, message: "Message sent successfully", data: message });
});
