import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Bot, MessageCircle } from 'lucide-react';
import { whatsappLink } from '../../data/site';
import ChatBot from '../chat/ChatBot';

export default function FloatingButtons() {
  const [show, setShow] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [quoteSignal, setQuoteSignal] = useState(0);
  const launcher = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  // Any button on the site can call openChat() / openChat({ quote: true }) from utils/chat.js
  useEffect(() => {
    const on = (e) => {
      setChatOpen(true);
      if (e.detail?.quote) setQuoteSignal((n) => n + 1);
    };
    window.addEventListener('pn:open-chat', on);
    return () => window.removeEventListener('pn:open-chat', on);
  }, []);

  // Give focus back to the launcher when the chat closes.
  useEffect(() => {
    if (wasOpen.current && !chatOpen) launcher.current?.focus();
    wasOpen.current = chatOpen;
  }, [chatOpen]);

  return (
    <>
      <div className={`fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 ${chatOpen ? 'invisible' : ''}`}>
        {show && <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="rounded-full border border-slate-300 bg-white p-3 text-slate-900 shadow-lg transition hover:bg-slate-100"><ArrowUp size={20} /></button>}
        <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="rounded-full bg-[#25D366] p-3.5 text-white shadow-lg transition hover:scale-110"><MessageCircle size={24} /></a>
        <button ref={launcher} onClick={() => setChatOpen(true)} aria-label="Open AI assistant chat" aria-haspopup="dialog" className="flex items-center gap-2 rounded-full bg-ink-900 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-ink-800">
          <Bot size={20} /><span className="hidden sm:inline">Ask AI</span>
        </button>
      </div>
      <ChatBot open={chatOpen} onOpenChange={setChatOpen} quoteSignal={quoteSignal} />
    </>
  );
}
