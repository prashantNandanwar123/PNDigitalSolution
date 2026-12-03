import { Search, Compass, PenTool, Code2, Rocket, Zap, Layers, BadgeIndianRupee, TrendingUp, Clock, Headphones } from 'lucide-react';

// Replace placeholders below with real business details.
export const site = {
  name: 'PN Digital Solution',
  tagline: 'Innovate. Develop. Automate. Grow.',
  url: 'https://www.example.com', // TODO: production domain
  email: 'info@pndigitalsolution.com',
  formEmail: 'info@pndigitalsolution.com', // TODO: inbox that receives enquiries via FormSubmit (first submission sends an activation email)
  phone: '+918390535956', 
  location: 'Nagpur, Maharashtra, India',
  whatsapp: '918390535956', // TODO: country code + number, digits only
  social: { linkedin: '#', instagram: '#', facebook: '#' },
};

export const whatsappLink = (text = 'Hello PN Digital Solution, I would like to discuss a project.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const budgets = [
  'Below ₹50,000',
  '₹50,000 – ₹2,00,000',
  '₹2,00,000 – ₹5,00,000',
  'Above ₹5,00,000',
  'Not sure yet',
];

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact Us', to: '/contact' },
];

export const processSteps = [
  { n: '01', title: 'Discover', icon: Search, text: "Understand the client's business requirements.", detail: 'We run a discovery call, study your goals, users and current tools, and document what success looks like.' },
  { n: '02', title: 'Strategize', icon: Compass, text: 'Plan the right technology and project roadmap.', detail: 'We choose the right stack, define scope and milestones, and agree on a clear roadmap and timeline.' },
  { n: '03', title: 'Design', icon: PenTool, text: 'Create modern UI/UX and prototypes.', detail: 'Wireframes and interactive prototypes let you review flows and visuals before development begins.' },
  { n: '04', title: 'Develop', icon: Code2, text: 'Build, integrate, and test the solution.', detail: 'We build in iterations, integrate third-party services and test across devices and scenarios.' },
  { n: '05', title: 'Launch & Support', icon: Rocket, text: 'Deploy the product and provide ongoing support.', detail: 'We deploy, monitor the launch and stay available for fixes, updates and future enhancements.' },
];

export const whyChoose = [
  { icon: Zap, title: 'Customized Business Solutions', text: 'Built around your workflow, not forced into a template.' },
  { icon: Layers, title: 'Modern Technology Stack', text: 'React, Spring Boot, Node.js, cloud and AI APIs.' },
  { icon: BadgeIndianRupee, title: 'Affordable Pricing', text: 'Flexible engagement models for startups to enterprises.' },
  { icon: TrendingUp, title: 'Scalable Architecture', text: 'Foundations that keep working as your business grows.' },
  { icon: Clock, title: 'On-Time Delivery', text: 'Clear milestones and regular progress updates.' },
  { icon: Headphones, title: 'Dedicated Technical Support', text: 'Real people to help after launch, too.' },
];

export const techStack = [
  { group: 'Frontend', items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Java', 'Spring Boot', 'Node.js', 'REST APIs'] },
  { group: 'Database', items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
  { group: 'Cloud & DevOps', items: ['AWS', 'Git', 'GitHub', 'CI/CD'] },
  { group: 'AI & Automation', items: ['AI APIs', 'Chatbots', 'Workflow Automation'] },
];

export const plans = [
  { name: 'Basic Plan', for: 'For startups and small businesses.', col: 1 },
  { name: 'Standard Plan', for: 'For growing businesses.', col: 2, popular: true },
  { name: 'Premium Plan', for: 'For enterprises and custom requirements.', col: 3 },
];
// [feature, basic, standard, premium]
export const planRows = [
  ['Free requirement consultation', 1, 1, 1],
  ['Responsive UI design', 1, 1, 1],
  ['Basic SEO setup', 1, 1, 1],
  ['Custom features & integrations', 0, 1, 1],
  ['Admin dashboard', 0, 1, 1],
  ['Priority support', 0, 1, 1],
  ['Dedicated project manager', 0, 0, 1],
  ['Custom architecture & scaling', 0, 0, 1],
  ['SLA-based maintenance', 0, 0, 1],
];

export const businessSolutions = [
  { title: 'CRM Software', text: 'Track leads, customers and follow-ups in one place.' },
  { title: 'HRMS Software', text: 'Attendance, leave, payroll and employee records.' },
  { title: 'ERP Solutions', text: 'Connect inventory, sales, finance and operations.' },
  { title: 'AI Lead Generation Agent', text: 'Capture and qualify leads automatically.' },
  { title: 'Fintech Solutions', text: 'Payment gateway, UPI, payin/payout and wallets.' },
  { title: 'Business Automation', text: 'Remove repetitive work with workflow automation.' },
];

// TODO: replace with your real name and your own words.
export const founder = {
  name: 'Prashant N.',
  role: 'Founder, PN Digital Solution',
  photo: '/images/founder.png',
  quote: 'Businesses should spend their time growing, not struggling with scattered tools and manual work. That is why we build digital solutions that are simple, scalable and made around your goals.',
};
