// Vercel Node function. The existing Express server handles local development.
import { mail, from, to, explain } from "../mail.mjs";
const attempts = new Map();
function limited(req) {
  const ip = String(
    req.headers["x-real-ip"] || req.socket?.remoteAddress || "unknown",
  );
  const now = Date.now();
  for (const [key, record] of attempts)
    if (record.until <= now) attempts.delete(key);
  const record = attempts.get(ip) || { until: now + 600000, count: 0 };
  if (attempts.size >= 5000 && !attempts.has(ip)) return true;
  attempts.set(ip, record);
  return ++record.count > 5;
}
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  if (!/^application\/json(?:;|$)/i.test(req.headers["content-type"] || ""))
    return res.status(415).end();
  if (limited(req)) return res.status(429).end();
  const { name, email, message } = req.body || {};
  if (
    [name, email, message].some((v) => typeof v !== "string" || !v.trim()) ||
    name.length > 80 ||
    email.length > 254 ||
    message.length > 3000 ||
    /[\r\n]/.test(name + email) ||
    !/^[-+.\w]+@[\w.-]+\.[a-z]{2,}$/i.test(email)
  )
    return res.status(400).end();
  const subject = "Portfolio inquiry from " + name;
  const text = [name, email, "", message].join("\n");
  const key = process.env.RESEND_API_KEY?.trim();
  try {
    if (key) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + key,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM?.trim() ||
            "Portfolio <onboarding@resend.dev>",
          to: [to],
          reply_to: email,
          subject,
          text,
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok || !(await response.json()).id) {
        console.error("Resend delivery failed", response.status);
        return res.status(502).end();
      }
    } else {
      if (!mail) return res.status(503).end();
      await mail.sendMail({ from, to, replyTo: email, subject, text });
    }
    return res.status(200).json({ sent: true });
  } catch (err) {
    console.error(key ? "Resend request failed" : explain(err));
    return res.status(502).end();
  }
}
