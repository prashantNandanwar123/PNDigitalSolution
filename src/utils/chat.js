// Lets any component open the chatbot, e.g. openChat({ quote: true }) starts the quote flow.
export const openChat = (opts = {}) =>
  window.dispatchEvent(new CustomEvent('pn:open-chat', { detail: opts }));
