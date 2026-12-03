import { services } from '../data/services';
import { faqs } from '../data/faqs';
import { plans, processSteps, budgets } from '../data/site';

// Optional: point this at YOUR backend (which calls an LLM with your API key) to get live AI answers.
// Expected contract:  POST { message, history }  ->  { reply: "text" }
// Never put an LLM API key in this front-end code. Leave empty to use the built-in assistant.
const REMOTE = import.meta.env.VITE_AI_CHAT_ENDPOINT;
export const hasRemoteAI = Boolean(REMOTE);

const first = (n = '') => n.trim().split(/\s+/)[0];

/* ---------- chips ---------- */
export const mainChips = [
  { label: 'Get a free quote', intent: 'quote' },
  { label: 'Our services', intent: 'services' },
  { label: 'Pricing plans', intent: 'pricing' },
  { label: 'How we work', intent: 'process' },
  { label: 'Contact details', intent: 'contact' },
];
export const cancelChip = { label: 'Cancel', intent: 'cancel' };
export const confirmChips = [
  { label: 'Submit enquiry', intent: 'submit' },
  { label: 'Start over', intent: 'restart' },
];

/* ---------- lead capture: the last step ("confirm") calls submitLead ---------- */
export const leadSteps = [
  { key: 'name', prompt: () => 'First, what’s your full name?', placeholder: 'Your full name', autoComplete: 'name', inputMode: 'text' },
  { key: 'email', prompt: (d) => `Nice to meet you, ${first(d.name)}! What’s your email address?`, placeholder: 'you@company.com', autoComplete: 'email', inputMode: 'email' },
  { key: 'mobile', prompt: () => 'And your 10-digit Indian mobile number? Enter digits only (for example, 9876543210).', placeholder: '10-digit mobile number', autoComplete: 'tel-national', inputMode: 'numeric' },
  { key: 'company', prompt: () => 'What is your company or organisation name? Type “Skip” if this is a personal project.', placeholder: 'Company / organisation name (or Skip)', autoComplete: 'organization', inputMode: 'text' },
  { key: 'service', prompt: () => 'Which service are you interested in?', placeholder: 'Pick a service or type it', chips: [...services.map((s) => ({ label: s.title })), { label: 'Other' }] },
  { key: 'budget', prompt: () => 'What is your approximate budget? You can skip this.', placeholder: 'Pick a range or type it', chips: [...budgets.map((label) => ({ label })), { label: 'Skip' }] },
  { key: 'description', prompt: () => 'Tell us briefly what you want to build.', placeholder: 'Describe your project', inputMode: 'text' },
  { key: 'confirm', placeholder: 'Tap “Submit enquiry” above' },
];

/* ---------- intent detection ---------- */
const kw = {
  'website-development': ['website', 'web site', 'web app', 'landing page', 'ecommerce', 'e-commerce', 'online store', 'shopify', 'wordpress'],
  'custom-software-development': ['software', 'crm', 'hrms', 'erp', 'dashboard', 'custom app', 'admin panel'],
  'ai-automation-solutions': ['ai', 'chatbot', 'chat bot', 'automation', 'automate', 'lead generation', 'whatsapp automation', 'agent'],
  'fintech-solutions': ['fintech', 'payment', 'payments', 'gateway', 'upi', 'payin', 'payout', 'wallet'],
  'digital-marketing': ['seo', 'google ads', 'ads', 'marketing', 'social media'],
  'ui-ux-branding': ['logo', 'brand', 'branding', 'ui', 'ux', 'design', 'graphics'],
};
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const svcRe = Object.fromEntries(
  Object.entries(kw).map(([slug, list]) => [slug, list.map((k) => new RegExp(`\\b${esc(k)}\\b`, 'i'))])
);

function matchService(t) {
  let best = null;
  let bestScore = 0;
  for (const slug of Object.keys(svcRe)) {
    const score = svcRe[slug].filter((r) => r.test(t)).length;
    if (score > bestScore) { best = slug; bestScore = score; }
  }
  return best;
}

const STOP = new Set(['the', 'and', 'you', 'your', 'can', 'does', 'do', 'what', 'how', 'for', 'are', 'with', 'have', 'any', 'this', 'that', 'will', 'our', 'about', 'from', 'get', 'who']);
const tokens = (s) =>
  (s.toLowerCase().match(/[a-z0-9]+/g) || [])
    .filter((w) => w.length > 2 && !STOP.has(w))
    .map((w) => w.replace(/s$/, ''));

function matchFaq(text) {
  const user = new Set(tokens(text));
  if (!user.size) return -1;
  let best = -1;
  let bestScore = 0;
  faqs.forEach((f, i) => {
    const q = tokens(f.q);
    const hits = q.filter((w) => user.has(w)).length;
    const ratio = hits / (q.length || 1);
    if (hits >= 2 && ratio >= 0.4 && hits + ratio > bestScore) { best = i; bestScore = hits + ratio; }
  });
  return best;
}

export function detectIntent(text) {
  const t = text.toLowerCase().trim();
  const words = t.split(/\s+/).length;
  if (/^(hi+|hello+|hey+|namaste|good (morning|afternoon|evening))\b/.test(t) && words <= 4) return 'greeting';
  if (/\b(thanks?|thank you|thx)\b/.test(t) && words <= 6) return 'thanks';
  if (/^(bye|goodbye|see you)\b/.test(t)) return 'bye';
  if (/\b(quote|quotation|estimate|consultation|consult|contact me|call me|get in touch|start a project|hire you|work with you|enquiry|inquiry)\b/.test(t) || /^(book|schedule)\b/.test(t)) return 'quote';
  if (/\b(price|prices|pricing|cost|costs|charges?|rates?|how much|plans?|packages?)\b/.test(t)) return 'pricing';
  if (/\b(contact|phone|call|e-?mail|address|location|office|where are you|whatsapp(?! automation)|mobile number|your number)\b/.test(t)) return 'contact';
  if (/\b(process|steps|timeline|how long|how (do|does) (you|it|this) work|workflow of)\b/.test(t)) return 'process';
  if (/\b(portfolio|projects|past work|samples?|case stud(y|ies)|examples?)\b/.test(t)) return 'portfolio';
  if (/\b(about (you|us|the company|pn)|who are you|who is|founder|your company|your team)\b/.test(t)) return 'about';
  const maint = faqs.findIndex((f) => /maintenance/i.test(f.q));
  if (maint >= 0 && /\b(maintenance|maintain|after launch|post[- ]launch|amc)\b/.test(t)) return `faq:${maint}`;
  const svc = matchService(t);
  if (svc) return `svc:${svc}`;
  if (/\b(services?|offer|what (do|can) you (do|provide|build|make)|solutions?)\b/.test(t)) return 'services';
  const f = matchFaq(t);
  if (f >= 0) return `faq:${f}`;
  return 'fallback';
}

/* ---------- replies ---------- */
export const greeting = () => ({
  text: 'Hi! I’m the PN Digital Solution assistant, an automated helper. I can answer questions about our services, pricing and process, or take your project details so our team can contact you. What would you like to do?',
  chips: mainChips,
});

export function buildReply(intent) {
  if (intent === 'greeting') return greeting();
  if (intent === 'menu') return { text: 'Sure! What would you like to know?', chips: mainChips };
  if (intent === 'thanks') return { text: 'You’re welcome! Anything else I can help with?', chips: mainChips };
  if (intent === 'bye') return { text: 'Thanks for stopping by. If you need us later, we’re one message away.', card: { type: 'contact' } };

  if (intent === 'services') {
    return {
      text: `We help businesses build, automate and scale:\n\n${services.map((s) => `• ${s.title}: ${s.short}`).join('\n')}\n\nTap a service for details.`,
      chips: services.map((s) => ({ label: s.title, intent: `svc:${s.slug}` })),
    };
  }
  if (intent.startsWith('svc:')) {
    const s = services.find((x) => x.slug === intent.slice(4));
    if (s) {
      return {
        text: `${s.title}\n${s.overview}\n\nIncludes: ${s.items.join(', ')}.`,
        cta: [{ label: `View ${s.title}`, to: `/services/${s.slug}` }],
        chips: [{ label: 'Get a free quote', intent: 'quote' }, { label: 'Pricing plans', intent: 'pricing' }, { label: 'Other services', intent: 'services' }],
      };
    }
  }
  if (intent === 'pricing') {
    return {
      text: `We offer three engagement plans:\n\n${plans.map((p) => `• ${p.name}: ${p.for}`).join('\n')}\n\nThe final cost depends on your scope, so we prepare a tailored quotation after a free requirement consultation.`,
      chips: [{ label: 'Get a free quote', intent: 'quote' }, { label: 'How we work', intent: 'process' }],
    };
  }
  if (intent === 'process') {
    return {
      text: `Our process has five steps:\n\n${processSteps.map((s) => `${s.n}. ${s.title}: ${s.text}`).join('\n')}\n\nTimelines depend on scope. We agree milestones with you before development starts.`,
      chips: [{ label: 'Get a free quote', intent: 'quote' }, { label: 'Our services', intent: 'services' }],
    };
  }
  if (intent === 'contact') {
    return { text: 'Here’s how to reach our team directly:', card: { type: 'contact' }, chips: [{ label: 'Get a free quote', intent: 'quote' }] };
  }
  if (intent === 'portfolio') {
    return {
      text: 'You can browse examples of our work on the Portfolio page.',
      cta: [{ label: 'Open Portfolio', to: '/portfolio' }],
      chips: [{ label: 'Get a free quote', intent: 'quote' }],
    };
  }
  if (intent === 'about') {
    return {
      text: 'PN Digital Solution is a digital transformation partner: websites, custom software, AI automation, fintech and digital marketing for businesses that want to build, automate and scale.',
      cta: [{ label: 'About us', to: '/about' }],
      chips: mainChips,
    };
  }
  if (intent.startsWith('faq:')) {
    const f = faqs[Number(intent.slice(4))];
    if (f) return { text: f.a, chips: [{ label: 'Get a free quote', intent: 'quote' }, { label: 'Our services', intent: 'services' }] };
  }
  return {
    text: 'I’m not sure I understood that. I can help with our services, pricing and process, or take your details for a free quote. You can also contact the team directly.',
    chips: [...mainChips],
  };
}

/* ---------- optional live-AI backend ---------- */
export async function askRemote(message, history = []) {
  if (!REMOTE) return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    const res = await fetch(REMOTE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history }),
      signal: ctrl.signal,
    });
    if (!res.ok) return null;
    const json = await res.json();
    return typeof json.reply === 'string' && json.reply.trim() ? json.reply.trim() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
