# Portfolio deployment

This add-on is for the Swapnil Portfolio Mail Fix project. Keep the existing mail.mjs, profile.json, package.json, src, public and other project files. Copy the api directory and vercel.json alongside package.json. No new packages are required.

## GitHub and Vercel

1. Run npm run build. Commit the api directory and vercel.json to your repository. Never commit .env, credentials, node_modules or dist.
2. In Vercel, choose Add New → Project and import the GitHub repository. Choose the directory with package.json as Root Directory. Select Vite, Node 24.x, build command npm run build, output dist.
3. Set variables below for Production. Use the Vercel dashboard and mark secrets sensitive. Deploy. Redeploy after any environment changes.
4. Submit an inquiry on your live site, check the inbox and spam, and verify that Reply targets the visitor. Review Vercel function logs if needed.

## Choose one email provider

### Gmail with no custom domain

Leave RESEND_API_KEY unset. Set these environment variables individually.

- SMTP_USER = swapnilmotghareyt@gmail.com
- SMTP_PASS = your existing Google App Password
- CONTACT_TO = swapnilmotghare44@gmail.com

mail.mjs defaults to smtp.gmail.com, port 465 and SMTP_FROM equal to SMTP_USER. Google can block a new cloud login even if it worked locally.

### Resend over HTTPS

- RESEND_API_KEY = a sending-only key from https://resend.com/api-keys
- CONTACT_TO = swapnilmotghare44@gmail.com
- RESEND_FROM = an address on your verified domain for production, e.g. Portfolio <contact@yourdomain.com>

For testing without a domain, sign up with the exact CONTACT_TO address and omit RESEND_FROM. The default onboarding@resend.dev only supports tests to your own Resend account email. For live use verify a domain you control under https://resend.com/domains using the DNS records shown there. Gmail and the shared vercel.app domain cannot be verified by you. If a Resend key is set, the Vercel function uses Resend exclusively.

## Notes

npm run dev and npm run check:mail still use the original local Express/Gmail setup. The Vercel function handles /api/inquiries in production and does not use MongoDB. Rate limits are per running instance. For stronger spam protection configure a Vercel Firewall rule for POST /api/inquiries. Personal non-commercial projects can use Hobby within plan limits.
