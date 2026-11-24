# EmailJS setup

Contact form uses env vars (see `.env.example`). Do not hardcode keys in source.

1. Create a service and template at [emailjs.com](https://www.emailjs.com).
2. Template variables: `from_name`, `from_email`, `subject`, `message`.
3. Copy `.env.example` → `.env.local` and fill:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
```

4. Restart `npm run dev` and submit a test message from `/#contact`.
