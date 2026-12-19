import { mail, problem, explain } from "./mail.mjs";
if (problem) {
  console.error(problem);
  process.exitCode = 1;
} else {
  try {
    await mail.verify();
    console.log("SMTP connection and login verified. No email was sent.");
  } catch (err) {
    console.error(explain(err));
    process.exitCode = 1;
  } finally {
    mail.close();
  }
}
