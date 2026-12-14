import nodemailer from "nodemailer";

let transporter;
const getTransporter = () =>
  (transporter ??= nodemailer.createTransport(
    process.env.SMTP_HOST
      ? { host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT) || 587, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } }
      : { jsonTransport: true }
  ));

export const sendMail = async ({ to, subject, text }) => {
  await getTransporter().sendMail({ from: process.env.MAIL_FROM || "Flatora <no-reply@flatora.app>", to, subject, text });
  if (!process.env.SMTP_HOST) console.log(`SMTP is not configured. Email for ${to}:\n${text}`);
};
