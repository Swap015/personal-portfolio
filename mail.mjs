import nodemailer from "nodemailer";
import { existsSync } from "node:fs";
import profile from "./profile.json" with { type: "json" };

const file = new URL("./.env", import.meta.url);
if (existsSync(file)) process.loadEnvFile(file);
const env = process.env;
const host = (env.SMTP_HOST || "smtp.gmail.com").trim().toLowerCase();
const port = Number(env.SMTP_PORT || 465);
const user = env.SMTP_USER?.trim();
const gmail = host === "smtp.gmail.com";
const pass = gmail ? env.SMTP_PASS?.replace(/\s/g, "") : env.SMTP_PASS;
export const from = env.SMTP_FROM?.trim() || user;
export const to = env.CONTACT_TO?.trim() || profile.email;
export const problem =
  !user || !pass || !from || !to
    ? "Set SMTP_USER and SMTP_PASS in .env beside server.mjs. Check SMTP_FROM and CONTACT_TO. Restart the server."
    : gmail && pass.length !== 16
      ? "SMTP_PASS must contain the 16-character Google App Password created for SMTP_USER."
      : !Number.isInteger(port) || port < 1 || port > 65535
        ? "Invalid SMTP_PORT."
        : "";
export const mail = problem
  ? null
  : nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: { user, pass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
export function explain(err) {
  const code = err.code || "SMTP";
  let tip = "Check your SMTP account and sender settings.";
  if (code === "EAUTH" || err.responseCode === 535)
    tip =
      "Login rejected. Check SMTP_USER and generate a Google App Password from that same account.";
  if (
    [
      "ETIMEDOUT",
      "ECONNECTION",
      "ECONNREFUSED",
      "ESOCKET",
      "EDNS",
      "ENOTFOUND",
    ].includes(code)
  )
    tip =
      "Check DNS, internet access and outbound SMTP. Gmail supports port 465 or 587. Some hosts block both.";
  if (code === "EENVELOPE") tip = "Check SMTP_FROM and CONTACT_TO.";
  return [code, err.responseCode, tip].filter(Boolean).join(" ");
}
