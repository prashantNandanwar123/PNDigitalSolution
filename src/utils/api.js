import { site } from '../data/site';

// The receiving inbox must be activated once through the FormSubmit email link.
const FORM_EMAIL = import.meta.env.VITE_FORMSUBMIT_EMAIL || site.formEmail;
const ENDPOINT = FORM_EMAIL ? `https://formsubmit.co/ajax/${encodeURIComponent(FORM_EMAIL)}` : '';

export async function submitLead(data) {
  if (data._honey) return { ok: true };
  if (!ENDPOINT) throw new Error('Lead inbox is not configured. Set VITE_FORMSUBMIT_EMAIL.');
  const source = data.source || 'Website contact form';
  const payload = {
    name: data.name, email: data.email, mobile: data.mobile,
    company: data.company || 'Not provided', service: data.service,
    budget: data.budget || 'Not specified', message: data.description, source,
    _replyto: data.email,
    _subject: `New enquiry from ${data.name}: ${data.service} (${source})`,
    _template: 'table', _captcha: 'false',
  };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload), signal: ctrl.signal,
    });
    let json = {};
    try { json = await res.json(); } catch { /* non-JSON response */ }
    if (!res.ok || !(json.success === true || json.success === 'true'))
      throw new Error(json.message || `Email service returned HTTP ${res.status}`);
    return { ok: true };
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('Email service timed out. Please retry or use WhatsApp.');
    throw error;
  } finally { clearTimeout(timer); }
}
