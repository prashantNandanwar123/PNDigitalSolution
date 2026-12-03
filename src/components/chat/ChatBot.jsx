import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MapPin, MessageCircle, Phone, Send, X } from 'lucide-react';
import { services } from '../../data/services';
import { budgets, site, whatsappLink } from '../../data/site';
import { normalizeMobile, validateField } from '../../utils/validate';
import { submitLead } from '../../utils/api';
import {
  askRemote, buildReply, cancelChip, confirmChips, detectIntent, greeting, hasRemoteAI, leadSteps, mainChips,
} from '../../utils/chatEngine';

const first = (n = '') => n.trim().split(/\s+/)[0];

function Card({ card }) {
  if (card.type === 'contact') {
    const row = 'flex items-center gap-2 rounded-lg px-2 py-1.5 text-slate-800 transition hover:bg-slate-100';
    return (
      <div className="mt-3 space-y-0.5 rounded-xl border border-slate-200 bg-white p-1.5 text-sm">
        <a className={row} href={`tel:${site.phone}`}><Phone size={16} className="shrink-0 text-brand-link" />{site.phone}</a>
        <a className={row} href={`mailto:${site.email}`}><Mail size={16} className="shrink-0 text-brand-link" />{site.email}</a>
        <a className={row} href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={16} className="shrink-0 text-brand-link" />Chat on WhatsApp</a>
        <p className="flex items-center gap-2 px-2 py-1.5 text-slate-600"><MapPin size={16} className="shrink-0 text-brand-link" />{site.location}</p>
      </div>
    );
  }
  if (card.type === 'summary') {
    const d = card.data;
    const rows = [['Name', d.name], ['Email', d.email], ['Mobile', d.mobile], ['Company', d.company], ['Service', d.service], ['Budget', d.budget], ['Project', d.description]].filter(([, v]) => v);
    return (
      <dl className="mt-3 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex gap-3 px-3 py-2">
            <dt className="w-16 shrink-0 text-slate-500">{k}</dt>
            <dd className="min-w-0 break-words text-slate-900">{v}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return null;
}

const chipCls = 'rounded-full border border-brand-link/40 bg-white px-3 py-1.5 text-xs font-semibold text-brand-link transition hover:bg-brand-link hover:text-white focus-visible:bg-brand-link focus-visible:text-white';

export default function ChatBot({ open, onOpenChange, quoteSignal = 0 }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [sending, setSending] = useState(false);
  const [flow, setFlow] = useState(null); // { i: stepIndex, data: {...} } while collecting details

  const flowRef = useRef(null);
  const busyRef = useRef(false);
  const msgRef = useRef([]);
  const idRef = useRef(0);
  const mounted = useRef(false);
  const started = useRef(false);
  const lastSignal = useRef(0);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  const busy = typing || sending;
  const step = flow ? leadSteps[flow.i] : null;

  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  useEffect(() => { msgRef.current = messages; }, [messages]);

  const updateFlow = (f) => { flowRef.current = f; setFlow(f); };
  const push = (m) => setMessages((p) => [...p, { id: ++idRef.current, ...m }]);

  // Bot message with a short "typing" pause.
  const say = useCallback((msg) => new Promise((resolve) => {
    setTyping(true);
    const delay = Math.min(220, 90 + (msg.text?.length || 0));
    setTimeout(() => {
      if (mounted.current) {
        setTyping(false);
        setMessages((p) => [...p, { id: ++idRef.current, from: 'bot', ...msg }]);
      }
      resolve();
    }, delay);
  }), []);

  const askStep = async (i, data) => {
    const s = leadSteps[i];
    if (s.key === 'confirm') {
      await say({
        text: 'Please review your details. Tap “Submit enquiry” to send them to our team.',
        card: { type: 'summary', data },
        chips: confirmChips,
      });
    } else {
      await say({ text: s.prompt(data), chips: [...(s.chips || []), cancelChip] });
    }
  };

  const startQuote = async (intro = true) => {
    updateFlow({ i: 0, data: {} });
    if (intro) await say({ text: 'Happy to help! I just need a few details so our team can get back to you. It takes under a minute.' });
    await askStep(0, {});
  };

  // LAST STAGE: send everything to the API (FormSubmit) from the confirm step.
  const submit = async (data) => {
    setSending(true);
    setTyping(true);
    try {
      await submitLead({ ...data, source: 'AI Chatbot' });
      updateFlow(null);
      setSending(false);
      await say({
        text: `Thank you, ${first(data.name)}! Your enquiry has been sent and our team will contact you soon. If it’s urgent, you can reach us directly:`,
        card: { type: 'contact' },
        chips: [{ label: 'Ask another question', intent: 'menu' }],
      });
    } catch (error) {
      console.error('Lead submission failed:', error);
      setSending(false);
      setTyping(false);
      await say({
        text: 'Your enquiry could not be sent because our email service is temporarily unavailable. Your details are still here—tap “Try again”, or send them to us on WhatsApp.',
        chips: [{ label: 'Try again', intent: 'submit' }, { label: 'Chat on WhatsApp', href: whatsappLink() }],
      });
    }
  };

  const handleFlow = async (text, intent) => {
    const f = flowRef.current;
    const s = leadSteps[f.i];
    const t = text.toLowerCase();

    if (intent === 'cancel' || /^(cancel|stop|exit|quit|never ?mind)$/.test(t)) {
      updateFlow(null);
      await say({ text: 'No problem, I’ve cancelled that. Anything else I can help with?', chips: mainChips });
      return;
    }
    if (intent === 'restart' || /^(start over|restart)$/.test(t)) { await startQuote(false); return; }

    if (s.key === 'confirm') {
      if (intent === 'submit' || /^(submit|yes|confirm|send|ok|okay|try again)/.test(t)) { await submit(f.data); return; }
      await say({ text: 'Tap “Submit enquiry” to send your details, or “Start over” to change them.', chips: confirmChips });
      return;
    }

    let value = text.trim();
    if (s.key === 'mobile') value = normalizeMobile(text);
    if (s.key === 'company' && /^(skip|none|not applicable|n\/a)$/i.test(value)) value = 'Not provided';
    if (s.key === 'service') {
      const lower = t;
      const hit = services.find((x) => x.title.toLowerCase() === lower)
        || services.find((x) => lower.length >= 4 && (x.title.toLowerCase().includes(lower) || lower.includes(x.title.toLowerCase())));
      if (hit) value = hit.title;
      else if (/^other/.test(lower)) value = 'Other';
      else {
        await say({ text: 'Please choose one of the options below, or tap “Other”.', chips: [...s.chips, cancelChip] });
        return;
      }
    }
    if (s.key === 'budget') {
      if (/^(skip|no|none|-)$/.test(t)) value = 'Not specified';
      else value = budgets.find((b) => b.toLowerCase() === t) || value;
    }

    const err = validateField(s.key, value);
    if (err) { await say({ text: `${err} Please try again.`, chips: [cancelChip] }); return; }

    const data = { ...f.data, [s.key]: value };
    const next = f.i + 1;
    updateFlow({ i: next, data });
    await askStep(next, data);
  };

  const handleFree = async (text, intent) => {
    const it = intent || detectIntent(text);
    if (it === 'quote') { await startQuote(); return; }

    // Optional live AI: used for open questions when a backend endpoint is configured.
    if (hasRemoteAI && !intent && !['contact', 'greeting', 'thanks', 'bye'].includes(it)) {
      setTyping(true);
      const history = msgRef.current.slice(-10).map((m) => ({ role: m.from === 'user' ? 'user' : 'assistant', content: m.text }));
      const reply = await askRemote(text, history);
      if (reply) { setTyping(false); await say({ text: reply, chips: mainChips }); return; }
    }
    await say(buildReply(it));
  };

  const handleSend = async (raw, intent) => {
    const text = (raw || '').trim();
    if (!text || busyRef.current) return;
    busyRef.current = true;
    push({ from: 'user', text });
    setInput('');
    try {
      if (flowRef.current) await handleFlow(text, intent);
      else await handleFree(text, intent);
    } finally {
      busyRef.current = false;
    }
  };

  // First open: greet (or jump straight into the quote flow when opened from a "Get a quote" button).
  useEffect(() => {
    if (!open) return;
    if (!started.current) {
      started.current = true;
      busyRef.current = true;
      const run = quoteSignal ? (lastSignal.current = quoteSignal, startQuote()) : say(greeting());
      Promise.resolve(run).finally(() => { busyRef.current = false; });
    } else if (quoteSignal !== lastSignal.current) {
      lastSignal.current = quoteSignal;
      if (!flowRef.current && !busyRef.current) {
        busyRef.current = true;
        startQuote().finally(() => { busyRef.current = false; });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, quoteSignal]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, open]);

  // Focus the box when it opens on larger screens and during typed steps (not on phones, where it would hide the chips).
  const typedStep = !step || ['name', 'email', 'mobile', 'description'].includes(step.key);
  useEffect(() => {
    if (!open || busy || !typedStep) return;
    if (window.matchMedia('(min-width: 640px)').matches || flow) inputRef.current?.focus();
  }, [open, busy, typedStep, flow]);

  const lastBot = messages[messages.length - 1];
  const showChips = !busy && lastBot?.from === 'bot' && lastBot.chips?.length;

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          role="dialog"
          aria-label="PN Digital Solution assistant"
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          onKeyDown={(e) => { if (e.key === 'Escape') onOpenChange(false); }}
          className="fixed inset-x-3 bottom-3 z-50 flex h-[min(36rem,calc(100dvh_-_1.5rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.4)] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[24rem]"
        >
          <header className="flex items-center gap-3 bg-ink-900 px-4 py-3 text-white">
            <img src="/images/logo.png" alt="" className="h-9 w-9 rounded-full bg-white object-contain" />
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-bold !text-white">PN Assistant</h2>
              <p className="flex items-center gap-1.5 text-xs text-slate-300"><span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />Automated assistant · Ask me anything</p>
            </div>
            <button onClick={() => onOpenChange(false)} aria-label="Close chat" className="rounded-full p-2 text-slate-200 transition hover:bg-white/10 hover:text-white"><X size={18} /></button>
          </header>

          <div ref={listRef} role="log" aria-live="polite" aria-label="Conversation" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m) => (
              <div key={m.id} className={m.from === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <div className={`max-w-[88%] whitespace-pre-line break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${m.from === 'user' ? 'rounded-br-md bg-brand-link text-white' : 'rounded-bl-md bg-slate-100 text-slate-800'}`}>
                  {m.text}
                  {m.card && <div className="whitespace-normal"><Card card={m.card} /></div>}
                  {m.cta && (
                    <div className="mt-3 flex flex-wrap gap-2 whitespace-normal">
                      {m.cta.map((c) => (
                        <Link key={c.to} to={c.to} onClick={() => onOpenChange(false)} className="rounded-full bg-brand-link px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110">{c.label}</Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start" role="status">
                <span className="sr-only">Assistant is typing</span>
                <div className="flex gap-1 rounded-2xl rounded-bl-md bg-slate-100 px-4 py-3" aria-hidden="true">
                  {[0, 1, 2].map((d) => <span key={d} className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-400 motion-reduce:animate-none" style={{ animationDelay: `${d * 150}ms` }} />)}
                </div>
              </div>
            )}

            {showChips && (
              <div className="flex flex-wrap gap-2 pt-1">
                {lastBot.chips.map((c) => (c.href
                  ? <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className={chipCls}>{c.label}</a>
                  : <button key={c.label} onClick={() => handleSend(c.label, c.intent)} className={chipCls}>{c.label}</button>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleSend(input); }} className="flex items-center gap-2 border-t border-slate-200 px-3 py-2.5">
            <label htmlFor="pn-chat-input" className="sr-only">Type your message</label>
            <input
              id="pn-chat-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              disabled={step?.key === 'confirm'}
              inputMode={step?.inputMode}
              autoComplete={step?.autoComplete || 'off'}
              placeholder={step?.placeholder || 'Ask about services, pricing…'}
              className="input !rounded-full !py-2.5"
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send message" className="rounded-full bg-brand-link p-2.5 text-white transition hover:brightness-110 disabled:opacity-50"><Send size={18} /></button>
          </form>

          <footer className="flex items-center justify-around border-t border-slate-200 bg-slate-50 px-2 py-2 text-xs font-medium text-slate-700">
            <a href={`tel:${site.phone}`} className="flex items-center gap-1.5 rounded px-2 py-1 hover:text-brand-link"><Phone size={14} />Call</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 rounded px-2 py-1 hover:text-brand-link"><Mail size={14} />Email</a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded px-2 py-1 hover:text-brand-link"><MessageCircle size={14} />WhatsApp</a>
          </footer>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
