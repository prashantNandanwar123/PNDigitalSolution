# PN Digital Solution Website

React + Vite + Tailwind CSS + Framer Motion + React Router.

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Edit content
- `src/data/site.js`: **email, phone, location, WhatsApp number, social links**, nav, process, pricing rows
- `src/data/services.js`, `projects.js`, `testimonials.js`, `faqs.js`, `blog.js`
- Projects, testimonials and blog posts are clearly marked DEMO/SAMPLE. Replace with real content.
- Lead delivery: `src/utils/api.js` (`submitLead`) posts to FormSubmit. Both the contact form and the chatbot use it.
- Set your real domain in `src/data/site.js`, `public/robots.txt` and `public/sitemap.xml`.
- For hosting, configure SPA fallback to `index.html` (so routes like /services work on refresh).

## Enquiry emails (FormSubmit)
1. Set the inbox that should receive enquiries: `formEmail` in `src/data/site.js` (or `VITE_FORMSUBMIT_EMAIL` in `.env`, see `.env.example`).
2. Deploy and submit the form once from your live site. FormSubmit emails that inbox an **activation link**. Click it one time.
3. After that every enquiry arrives as a table-formatted email, with the visitor's email as reply-to. The subject shows whether it came from the contact form or the AI chatbot.

Note: FormSubmit does not work from `file://`. Use `npm run dev` or your live domain.

## AI chatbot
- `src/components/chat/ChatBot.jsx` is the UI. `src/utils/chatEngine.js` holds the answers, built from `services.js`, `faqs.js` and `site.js`.
- It answers questions about services, pricing, process and contact details, then can collect name, email, mobile, service, budget and project description. The **last step (confirm) calls `submitLead`**.
- Any button can open it: `import { openChat } from 'src/utils/chat'` then `openChat()` or `openChat({ quote: true })`.
- Out of the box it is a rule-based assistant (no API key, free). For live LLM answers, set `VITE_AI_CHAT_ENDPOINT` to **your own backend** that calls the model (`POST { message, history }` returns `{ reply }`). Never put an LLM API key in front-end code.

## What clients can expect
Content lives in `src/data/expect.js`. The old sample-testimonial carousel (`Testimonials.jsx`) is kept but unused: switch back to it once you have real, verified reviews.


## AI chatbot lead capture

The chatbot collects name, email, mobile, company name, service, budget and project details. Company name can be skipped for personal enquiries. Indian mobile numbers must contain exactly 10 digits and start with 6, 7, 8 or 9.

### Configure lead delivery

1. Set `VITE_FORMSUBMIT_EMAIL` in `.env` to the inbox that should receive enquiries.
2. Submit one test enquiry and click the FormSubmit activation link sent to that inbox.
3. On Vercel, add `VITE_FORMSUBMIT_EMAIL` under Project Settings → Environment Variables, then redeploy.

Chat response pauses are shorter. Submission now times out after 10 seconds with a useful retry/WhatsApp message if the external email service does not respond. FormSubmit must be activated; a frontend-only site cannot guarantee delivery when that third-party service is unavailable. For guaranteed lead storage, connect a server-side API and database.
