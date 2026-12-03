import { Mail, Phone, MapPin, MessageCircle, Bot } from "lucide-react";
import useSEO from "../hooks/useSEO";
import PageHero from "../components/common/PageHero";
import ContactForm from "../components/home/ContactForm";
import { site, whatsappLink } from "../data/site";
import { openChat } from "../utils/chat";

export default function Contact() {
  useSEO({
    title: "Contact Us",
    description:
      "Get a free consultation from PN Digital Solution. Tell us about your project and we will respond with the right solution.",
    path: "/contact",
  });
  return (
    <>
      <PageHero
        title="Let's Build Something Amazing Together"
        text="Tell us about your idea. Our team will help you find the right digital solution."
      />
      <section className="pb-24">
        <div className="container-x grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
          <aside className="glass h-fit space-y-5 p-6">
            <h2 className="text-lg font-bold">Contact details</h2>
            <a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:text-brand-link">
              <Mail className="shrink-0 text-brand-link" size={20} />
              {site.email}
            </a>
            <a href={`tel:${site.phone}`} className="flex gap-3 hover:text-brand-link">
              <Phone className="shrink-0 text-brand-link" size={20} />
              {site.phone}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-brand-link">
              <MessageCircle className="shrink-0 text-brand-link" size={20} />
              Chat on WhatsApp
            </a>
            <p className="flex gap-3">
              <MapPin className="shrink-0 text-brand-link" size={20} />
              {site.location}
            </p>
            <button onClick={() => openChat({ quote: true })} className="btn-ghost w-full">
              <Bot size={18} /> Get a quote with our AI assistant
            </button>
          </aside>
        </div>
      </section>
    </>
  );
}
