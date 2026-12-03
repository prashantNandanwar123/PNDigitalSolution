const rules = {
  name: (v) => (!v.trim() ? 'Enter your full name.' : ''),
  email: (v) => {
    if (!v.trim()) return 'Enter your email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return 'Enter a valid email, like name@example.com.';
    return '';
  },
  mobile: (v) => {
    if (!v) return 'Enter your mobile number.';
    if (!/^\d+$/.test(v)) return 'Mobile number can contain digits only.';
    if (v.length !== 10) return 'Mobile number must be exactly 10 digits.';
    if (!/^[6-9]/.test(v)) return 'Indian mobile numbers start with 6, 7, 8 or 9.';
    return '';
  },
  company: () => '',
  service: (v) => (!v ? 'Select the service you need.' : ''),
  description: (v) => (!v.trim() ? 'Tell us a little about your project.' : ''),
};

// Returns an error message for one field, or '' when valid. Used by the chatbot step by step.
export const validateField = (key, value = '') => (rules[key] ? rules[key](value) : '');

// Accepts "+91 98765-43210", "098765 43210" etc. and returns the bare 10 digits.
export function normalizeMobile(raw = '') {
  let d = raw.replace(/\D/g, '');
  if (d.length > 10 && d.startsWith('91')) d = d.slice(2);
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return d;
}

export function validateLead(v) {
  const e = {};
  Object.keys(rules).forEach((k) => {
    const msg = rules[k](v[k] ?? '');
    if (msg) e[k] = msg;
  });
  return e;
}
