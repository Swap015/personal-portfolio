import express from "express";
import { rateLimit } from "express-rate-limit";
import { MongoClient } from "mongodb";
import { mail, problem, from, to, explain } from "./mail.mjs";
const dev = process.argv.includes("--dev");
const app = express();
const env = process.env;
if (problem) console.warn("Contact form:", problem);
const client =
  env.MONGODB_URI &&
  new MongoClient(env.MONGODB_URI, { serverSelectionTimeoutMS: 4000 });
app.disable("x-powered-by");
app.use(express.json({ limit: "12kb" }));
app.post(
  "/api/inquiries",
  rateLimit({ limit: 5, windowMs: 600000 }),
  async (req, res) => {
    const { name, email, message } = req.body || {};
    if (
      [name, email, message].some((x) => typeof x !== "string" || !x.trim()) ||
      name.length > 80 ||
      message.length > 3000 ||
      email.length > 254 ||
      /[\r\n]/.test(name + email) ||
      !/^[-+.\w]+@[\w.-]+\.[a-z]{2,}$/i.test(email)
    )
      return res.sendStatus(400);
    if (!mail) return res.sendStatus(503);
    try {
      await mail.sendMail({
        to,
        from,
        replyTo: email,
        subject: "Portfolio inquiry from " + name,
        text: [name, email, "", message].join("\n"),
      });
    } catch (err) {
      console.error("Contact form:", explain(err));
      return res.sendStatus(502);
    }
    res.json({ sent: true });
    if (client)
      try {
        await client
          .db()
          .collection("inquiries")
          .insertOne({ name, email, message, createdAt: new Date() });
      } catch {
        console.error("Inquiry delivered but MongoDB archive failed");
      }
  },
);
const port = Number(dev ? env.DEV_PORT || 5173 : env.PORT || 3000);
const server = app.listen(port, dev ? "127.0.0.1" : "0.0.0.0", () =>
  console.log(
    "Portfolio http://" + (dev ? "127.0.0.1" : "localhost") + ":" + port,
  ),
);
if (dev) {
  const { createServer } = await import("vite");
  const vite = await createServer({
    server: { middlewareMode: true, hmr: { server } },
  });
  app.use(vite.middlewares);
} else app.use(express.static("dist"));
