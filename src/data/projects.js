import { Globe, ShoppingCart, Users, Briefcase, CreditCard, Bot } from 'lucide-react';

// DEMO projects — replace with real client work when available.
export const projects = [
  { id: 'business-website', title: 'Business Website', category: 'Website Development', icon: Globe, color: 'from-sky-500 to-blue-700', desc: 'A modern corporate website with service pages, enquiry forms and SEO structure.', tech: ['React.js', 'Tailwind CSS', 'REST APIs'] },
  { id: 'ecommerce-platform', title: 'E-commerce Platform', category: 'Website Development', icon: ShoppingCart, color: 'from-indigo-500 to-violet-700', desc: 'Product catalogue, cart, checkout and order management in one storefront.', tech: ['React.js', 'Node.js', 'MongoDB'] },
  { id: 'crm-system', title: 'CRM Management System', category: 'Custom Software', icon: Users, color: 'from-blue-500 to-cyan-600', desc: 'Lead pipeline, customer records, follow-up reminders and sales reports.', tech: ['React.js', 'Spring Boot', 'MySQL'] },
  { id: 'hrms-software', title: 'HRMS Software', category: 'Custom Software', icon: Briefcase, color: 'from-purple-500 to-fuchsia-600', desc: 'Employee records, attendance, leave management and payroll summaries.', tech: ['React.js', 'Java', 'PostgreSQL'] },
  { id: 'fintech-gateway', title: 'Fintech Payment Gateway', category: 'Fintech', icon: CreditCard, color: 'from-cyan-500 to-blue-700', desc: 'Payin and payout flows with UPI support, wallet ledger and admin dashboard.', tech: ['Spring Boot', 'PostgreSQL', 'AWS'] },
  { id: 'ai-lead-agent', title: 'AI Lead Generation Agent', category: 'AI & Automation', icon: Bot, color: 'from-violet-500 to-blue-600', desc: 'A chat agent that qualifies visitors and sends leads to your CRM or WhatsApp.', tech: ['AI APIs', 'Node.js', 'Workflow Automation'] },
];
