````markdown
# 📧 Next.js Email-Sender API

A lightweight Next.js app that exposes two REST endpoints for sending transactional emails via two popular 3rd-party providers:

- [Resend](https://resend.com)
- [Brevo (formerly Sendinblue)](https://www.brevo.com)

---

## 🚀 Quick Start

1. Clone / create the project
   ```bash
   npx create-next-app my-email-api
   cd my-email-api
   ```
````

2. Install dependencies

   ```bash
   npm i resend @sendinblue/client   # or yarn / pnpm
   ```

3. Add your API keys to `.env.local`

   ```bash
   RESEND_API_KEY=re_xxxxxxxxxxxx
   BREVO_API_KEY=xkeysib-xxxxxxxxxxxx
   ```

4. Run the dev server
   ```bash
   npm run dev          # http://localhost:3000
   ```

---

## 📬 API Endpoints

| Method | Endpoint           | Provider | Body (JSON)                                                                  |
| ------ | ------------------ | -------- | ---------------------------------------------------------------------------- |
| POST   | `/api/send-email`  | Resend   | `{ to: string, subject: string, html?: string, text?: string }`              |
| POST   | `/api/brevo-email` | Brevo    | `{ to: string, subject: string, html?: string, text?: string, sender?: {} }` |

Both return `200 { success: true, messageId }` on success or `500 { error }` on failure.

---

## 🛠️ Project Structure

```
├── app
│   ├── api
│   │   ├── send-email/route.js   # Resend handler
│   │   └── brevo-email/route.js  # Brevo handler
│   └── page.js                   # (optional) landing page
├── .env.local
└── README.md
```

---

## 🧪 Example cURL

**Resend**

```bash
curl -X POST http://localhost:3000/api/send-email \
  -H "Content-Type: application/json" \
  -d '{"to":"alice@example.com","subject":"Hello","text":"Hi from Resend"}'
```

**Brevo**

```bash
curl -X POST http://localhost:3000/api/brevo-email \
  -H "Content-Type: application/json" \
  -d '{"to":"bob@example.com","subject":"Hello","text":"Hi from Brevo"}'
```

---

## 📚 Learn More

- [Next.js Docs](https://nextjs.org/docs)
- [Resend Docs](https://resend.com/docs)
- [Brevo API Docs](https://developers.brevo.com)

---

## 🚀 Deploy on Vercel

Push to GitHub and import into [Vercel](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=github&utm_campaign=create-next-app).  
Add `RESEND_API_KEY` and `BREVO_API_KEY` in the Environment Variables section—done!

Happy emailing! 📮

```

```
