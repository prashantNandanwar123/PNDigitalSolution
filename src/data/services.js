import { Globe, Code2, Bot, Landmark, Megaphone, Palette } from 'lucide-react';

export const services = [
  {
    slug: 'website-development', title: 'Website Development', icon: Globe, color: 'from-sky-400 to-blue-600',
    short: 'Fast, responsive and SEO-ready websites that turn visitors into enquiries.',
    items: ['Business Websites', 'E-commerce Development', 'Custom Web Applications', 'Landing Pages'],
    overview: 'We design and build websites that represent your brand properly and work hard for your business, from simple company sites to full e-commerce stores and custom web apps.',
    benefits: ['Mobile-first, responsive layouts', 'SEO-friendly structure and fast loading', 'Easy content updates', 'Conversion-focused page design'],
  },
  {
    slug: 'custom-software-development', title: 'Custom Software Development', icon: Code2, color: 'from-blue-500 to-indigo-600',
    short: 'Tailor-made business software that fits the way your team actually works.',
    items: ['CRM Systems', 'HRMS Solutions', 'ERP Software', 'Admin Dashboards'],
    overview: 'Off-the-shelf tools rarely match your process. We build secure, scalable software around your workflow so your team spends less time on manual work.',
    benefits: ['Built around your processes', 'Role-based access and security', 'Reports and dashboards', 'Scalable architecture'],
  },
  {
    slug: 'ai-automation-solutions', title: 'AI & Automation Solutions', icon: Bot, color: 'from-violet-500 to-purple-600',
    short: 'Chatbots, lead agents and workflows that save time and capture more leads.',
    items: ['AI Chatbots', 'AI Lead Generation Agents', 'Workflow Automation', 'WhatsApp Automation'],
    overview: 'We use AI APIs and automation to answer customers, qualify leads and remove repetitive tasks, so your team can focus on growth.',
    benefits: ['Faster responses to customers', 'Automated lead capture and follow-up', 'Fewer manual errors', 'Integrates with your existing tools'],
  },
  {
    slug: 'fintech-solutions', title: 'Fintech Solutions', icon: Landmark, color: 'from-cyan-400 to-blue-600',
    short: 'Secure payment and wallet systems for modern digital businesses.',
    items: ['Payment Gateway Integration', 'UPI Integration', 'Payin & Payout Systems', 'Wallet Management'],
    overview: 'We build and integrate payment infrastructure with a focus on reliability, reconciliation and security, so money moves smoothly through your platform.',
    benefits: ['Secure transaction flows', 'Transaction tracking and reconciliation', 'Multiple payment methods', 'Admin controls and audit trails'],
  },
  {
    slug: 'digital-marketing', title: 'Digital Marketing', icon: Megaphone, color: 'from-fuchsia-500 to-purple-600',
    short: 'Search, ads and social campaigns focused on quality leads.',
    items: ['SEO', 'Google Ads', 'Social Media Marketing', 'Lead Generation'],
    overview: 'We help the right customers find you with search optimisation, paid campaigns and social media, and we track what actually brings enquiries.',
    benefits: ['Better visibility on search', 'Targeted ad campaigns', 'Consistent social presence', 'Measurable lead tracking'],
  },
  {
    slug: 'ui-ux-branding', title: 'UI/UX & Branding', icon: Palette, color: 'from-orange-400 to-pink-500',
    short: 'Clear interfaces and a brand identity people remember.',
    items: ['Logo Design', 'Brand Identity', 'UI/UX Design', 'Creative Graphics'],
    overview: 'Good design builds trust. We create brand identities and user-friendly interfaces that look professional and are easy to use.',
    benefits: ['Consistent brand identity', 'Intuitive user flows', 'Prototypes before development', 'Assets for web and print'],
  },
];
