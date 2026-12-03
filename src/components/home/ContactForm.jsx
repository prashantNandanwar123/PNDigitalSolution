import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, MessageCircle, Loader2 } from "lucide-react";
import { services } from "../../data/services";
import { validateLead } from "../../utils/validate";
import { submitLead } from "../../utils/api";
import { budgets, whatsappLink } from "../../data/site";
const empty = {
  name: "",
  email: "",
  mobile: "",
  company: "",
  service: "",
  budget: "",
  description: "",
  _honey: "",
};

function Field({ label, error, required, children, id }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-slate-900"
      >
        {label}
        {required && <span className="text-brand-link"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [params] = useSearchParams();
  const pre =
    services.find((s) => s.slug === params.get("service"))?.title || "";
  const [v, setV] = useState({ ...empty, service: pre });
  const [err, setErr] = useState({});
  const [state, setState] = useState("idle");

  const set = (k) => (e) => {
    let val = e.target.value;
    if (k === "mobile") val = val.replace(/\D/g, "").slice(0, 10);
    setV((p) => ({ ...p, [k]: val }));
    if (err[k]) setErr((p) => ({ ...p, [k]: undefined }));
  };
  const props = (k) => ({
    id: k,
    value: v[k],
    onChange: set(k),
    className: `input ${err[k] ? "!border-red-400" : ""}`,
    "aria-invalid": !!err[k],
    "aria-describedby": err[k] ? `${k}-err` : undefined,
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    const eMap = validateLead(v);
    setErr(eMap);
    if (Object.keys(eMap).length) return;
    setState("sending");
    try {
      await submitLead({ ...v, source: "Website contact form" });
      setState("done");
      setV(empty);
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div className="glass p-10 text-center" role="status">
        <CheckCircle2 className="mx-auto text-emerald-400" size={48} />
        <h3 className="mt-4 text-2xl font-bold">
          Thank you! Your enquiry is received.
        </h3>
        <p className="mt-2 text-slate-600">
          Our team will contact you soon. Need a faster reply? Message us on
          WhatsApp.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            <MessageCircle size={18} /> Chat on WhatsApp
          </a>
          <button onClick={() => setState("idle")} className="btn-ghost">
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="glass grid gap-5 p-6 sm:grid-cols-2 sm:p-8"
    >
      {/* Spam trap: hidden from people, bots fill it in and the submission is dropped */}
      <input
        type="text"
        name="_honey"
        value={v._honey}
        onChange={set("_honey")}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      <Field id="name" label="Full Name" required error={err.name}>
        <input
          {...props("name")}
          autoComplete="name"
          placeholder="Your full name"
        />
      </Field>
      <Field id="email" label="Email Address" required error={err.email}>
        <input
          {...props("email")}
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
        />
      </Field>
      <Field id="mobile" label="Mobile Number" required error={err.mobile}>
        <input
          {...props("mobile")}
          type="tel"
          inputMode="numeric"
          maxLength={10}
          autoComplete="tel-national"
          placeholder="10-digit mobile number"
        />
      </Field>
      <Field id="company" label="Company Name" error={err.company}>
        <input
          {...props("company")}
          autoComplete="organization"
          placeholder="Your company"
        />
      </Field>
      <Field id="service" label="Service Required" required error={err.service}>
        <select {...props("service")}>
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug}>{s.title}</option>
          ))}
          <option>Other</option>
        </select>
      </Field>
      <Field id="budget" label="Project Budget" error={err.budget}>
        <select {...props("budget")}>
          <option value="">Select a range</option>
          {budgets.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field
          id="description"
          label="Project Description"
          required
          error={err.description}
        >
          <textarea
            {...props("description")}
            rows={5}
            placeholder="Tell us what you want to build"
          />
        </Field>
      </div>
      {state === "error" && (
        <p role="alert" className="text-sm text-red-400 sm:col-span-2">
          Something went wrong. Please try again or message us on WhatsApp.
        </p>
      )}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        <button
          type="submit"
          disabled={state === "sending"}
          className="btn-primary disabled:opacity-60"
        >
          {state === "sending" ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Sending
            </>
          ) : (
            "Send Enquiry"
          )}
        </button>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
          className="btn-ghost"
        >
          <MessageCircle size={18} /> Chat on WhatsApp
        </a>
      </div>
    </form>
  );
}
