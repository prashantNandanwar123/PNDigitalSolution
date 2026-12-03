import { ClipboardList, MonitorSmartphone, CalendarClock, ShieldCheck, LifeBuoy } from 'lucide-react';

// What working with PN Digital Solution looks like, stage by stage.
// Kept in line with the "Our Working Process" copy in site.js. Edit freely, but only promise what you deliver.
export const expectations = [
  {
    icon: ClipboardList, stage: 'Before we start', title: 'A clear plan before any code is written',
    text: 'We run a discovery call, study your goals, users and current tools, then agree scope, milestones and a timeline with you.',
    gets: ['Requirement summary', 'Scope and milestones', 'Project timeline'],
  },
  {
    icon: MonitorSmartphone, stage: 'Design', title: 'See it before it’s built',
    text: 'Wireframes and interactive prototypes let you review flows and visuals first, so changes happen early, when they are easiest.',
    gets: ['Wireframes', 'Interactive prototype'],
  },
  {
    icon: CalendarClock, stage: 'Build', title: 'Regular progress updates',
    text: 'We build in iterations with clear milestones, so you always know where the project stands and nothing comes as a surprise.',
    gets: ['Milestone updates', 'Iterative builds'],
  },
  {
    icon: ShieldCheck, stage: 'Launch', title: 'Tested before it goes live',
    text: 'We test across devices and real scenarios, check every third-party integration, then deploy and monitor the launch with you.',
    gets: ['Cross-device testing', 'Monitored launch'],
  },
  {
    icon: LifeBuoy, stage: 'After launch', title: 'Support that doesn’t disappear',
    text: 'We stay available for fixes, updates and future enhancements. Ask us about a maintenance plan that suits your business.',
    gets: ['Fixes and updates', 'Technical support'],
  },
];

export const assurances = [
  'Free requirement consultation',
  'Flexible engagement models, from startups to enterprises',
  'Dedicated technical support',
];
