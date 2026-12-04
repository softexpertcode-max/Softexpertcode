'use client';

import { use } from 'react';
import Link from 'next/link';
import {
  ArrowLeft, ArrowRight, Check, Clock, Tag, ChevronRight,
  Code2, Bot, ShieldCheck, TrendingUp, Share2, Rocket,
  Zap, Users, Award, MessageSquare, CheckCircle2,
} from 'lucide-react';
import contentData from '@/data/content.json';
import { notFound } from 'next/navigation';

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  Code2, Bot, ShieldCheck, TrendingUp, Share2, Rocket, CheckCircle2,
};

// Per-service rich data for Glaxit-style sections
const serviceExtras: Record<string, {
  heroTagline: string;
  whatWeDo: { title: string; desc: string; imageUrl: string };
  whyChooseUs: { title: string; points: string[] };
  process: { step: string; title: string; desc: string }[];
  stats: { value: string; label: string }[];
  faq: { q: string; a: string }[];
}> = {
  'web-development': {
    heroTagline: 'Your website is your most powerful sales tool. We build it like one.',
    whatWeDo: {
      title: 'High-Performance Websites That Convert',
      desc: 'We build fast, beautiful web apps using modern tech like Next.js and React — mobile-first, SEO-ready, and built to scale. Every pixel is purposeful. Every interaction is intentional. We don\'t just deliver code, we deliver results.',
      imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=700&q=80',
    },
    whyChooseUs: {
      title: 'Why Businesses Choose Us for Web Development',
      points: [
        'Next.js experts with 100+ websites delivered',
        'Mobile-first — over 70% of your users are on phones',
        'Built for speed — Google PageSpeed scores above 90',
        'SEO architecture baked in from day one',
        'Full-stack: frontend, backend, database, cloud',
        'Weekly progress updates — no black boxes',
      ],
    },
    process: [
      { step: '01', title: 'Discovery Call', desc: 'We dig deep into your business goals, audience, and competitors before writing a single line of code.' },
      { step: '02', title: 'Design & Wireframes', desc: 'Visual prototypes in Figma so you see exactly what you\'re getting before development starts.' },
      { step: '03', title: 'Development Sprint', desc: 'Clean, modern code with weekly demos. You\'re always in the loop.' },
      { step: '04', title: 'Testing & QA', desc: 'Cross-browser, cross-device testing to ensure everything is flawless before launch.' },
      { step: '05', title: 'Launch & Handover', desc: 'Zero-downtime deployment, SSL, CDN setup — we handle everything. Then we hand over the keys.' },
    ],
    stats: [
      { value: '40+', label: 'Websites Delivered' },
      { value: '90+', label: 'Avg PageSpeed Score' },
      { value: '4-12 wks', label: 'Delivery Time' },
      { value: 'Rs. 50K+', label: 'Starting Price' },
    ],
    faq: [
      { q: 'Do you build on WordPress?', a: 'We prefer modern frameworks like Next.js for performance and scalability, but can work with WordPress for content-heavy sites.' },
      { q: 'Will my website be mobile-friendly?', a: 'Absolutely — mobile-first is our default approach. Every layout is tested on phones and tablets.' },
      { q: 'Do you provide hosting?', a: 'Yes — we set up and configure Vercel, AWS, or your preferred hosting and hand over full access.' },
    ],
  },
  'mobile-app': {
    heroTagline: 'Mobile is where your customers live. Build an app they love.',
    whatWeDo: {
      title: 'Native-Quality Apps for iOS and Android',
      desc: 'We build cross-platform mobile apps with React Native and Flutter that look and feel completely native. Fast loading, smooth animations, offline support, real-time features — everything your users expect from a world-class app.',
      imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=700&q=80',
    },
    whyChooseUs: {
      title: 'Why Choose Us for Your Mobile App',
      points: [
        'React Native & Flutter specialists — one codebase, two platforms',
        'Full app lifecycle: design, build, deploy, support',
        'App Store & Play Store submission handled for you',
        'Real-time features with Firebase and WebSockets',
        'Offline-first architecture for all connectivity situations',
        'Push notifications, analytics, and crash reporting included',
      ],
    },
    process: [
      { step: '01', title: 'Requirements & Scope', desc: 'We map every feature, screen, and user journey before design begins.' },
      { step: '02', title: 'UI/UX Design', desc: 'High-fidelity Figma prototypes that feel alive — interactive and ready for user testing.' },
      { step: '03', title: 'Development', desc: 'Agile sprints with weekly builds you can install and test on your own device.' },
      { step: '04', title: 'Testing on Real Devices', desc: 'Tested on 10+ real iOS and Android devices — not just simulators.' },
      { step: '05', title: 'App Store Launch', desc: 'We handle the entire submission process for both stores. You focus on the launch party.' },
    ],
    stats: [
      { value: '20+', label: 'Apps Shipped' },
      { value: '4.7★', label: 'Avg Store Rating' },
      { value: '6-16 wks', label: 'Delivery Time' },
      { value: 'Rs. 80K+', label: 'Starting Price' },
    ],
    faq: [
      { q: 'iOS or Android or both?', a: 'Both — using React Native or Flutter we build one codebase that runs natively on both platforms, saving you time and cost.' },
      { q: 'Can I test during development?', a: 'Yes — we send you weekly TestFlight (iOS) and APK (Android) builds so you can test on your own device.' },
      { q: 'Do you help with App Store submission?', a: 'Absolutely — we handle all the metadata, screenshots, review guidelines, and submission for both stores.' },
    ],
  },
  'custom-software': {
    heroTagline: 'Generic software holds you back. We build exactly what you need.',
    whatWeDo: {
      title: 'Software Built Precisely for Your Business',
      desc: 'No templates, no workarounds. We architect and build custom systems — ERP, CRM, SaaS platforms, admin dashboards — that fit your workflows perfectly. Scalable from day one, maintainable forever.',
      imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&q=80',
    },
    whyChooseUs: {
      title: 'Why Custom Software from SoftExpertCode',
      points: [
        'Zero-compromise — built 100% around your requirements',
        'Scalable cloud architecture from day one',
        'Multi-user role-based access control',
        'Seamless integrations with your existing tools',
        'Full source code ownership — no vendor lock-in',
        'Post-launch support and maintenance included',
      ],
    },
    process: [
      { step: '01', title: 'Business Analysis', desc: 'Deep dive into your workflows, pain points, and what an ideal system looks like for your team.' },
      { step: '02', title: 'Architecture Design', desc: 'Database schema, system architecture, API design — solid foundations for a scalable product.' },
      { step: '03', title: 'Iterative Development', desc: 'Sprint-based delivery with working software every two weeks. Feedback loops are short.' },
      { step: '04', title: 'Integration & Testing', desc: 'Connect with your existing systems. Thorough QA at every layer.' },
      { step: '05', title: 'Training & Handover', desc: 'Your team gets full training, documentation, and admin access to run everything independently.' },
    ],
    stats: [
      { value: '15+', label: 'Custom Systems Built' },
      { value: '99.9%', label: 'Uptime on Production' },
      { value: '8-20 wks', label: 'Delivery Time' },
      { value: 'Rs. 1.2L+', label: 'Starting Price' },
    ],
    faq: [
      { q: 'Do we own the source code?', a: 'Yes — 100% ownership. Full source code is yours at handover. No vendor lock-in, ever.' },
      { q: 'Can it integrate with our existing tools?', a: 'Yes — we integrate with any tool that has an API: ERPs, CRMs, payment gateways, government portals, and more.' },
      { q: 'What if requirements change mid-project?', a: 'We use an agile approach specifically to handle changing requirements. We adapt, re-scope, and keep you in control.' },
    ],
  },
  'ai-automation': {
    heroTagline: 'Stop doing manually what AI can handle in seconds.',
    whatWeDo: {
      title: 'Intelligent Automation That Scales With You',
      desc: 'We integrate AI into your existing workflows, build custom chatbots and assistants, and automate repetitive processes. The result: your team spends time on what matters, while AI handles the rest 24/7.',
      imageUrl: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=700&q=80',
    },
    whyChooseUs: {
      title: 'Why Our AI Solutions Deliver Real ROI',
      points: [
        'ChatGPT and OpenAI API specialists since day one',
        'No-code and custom-code automation — whatever fits',
        'Workflow automations using Make.com, Zapier, and n8n',
        'Custom AI agents trained on your business data',
        'Measurable ROI — we track time and cost savings',
        'Secure — your data never leaves your environment',
      ],
    },
    process: [
      { step: '01', title: 'Process Audit', desc: 'We identify every manual, repetitive task in your business that AI can handle better.' },
      { step: '02', title: 'Solution Design', desc: 'We design the right AI stack — sometimes no-code, sometimes custom ML models. Always practical.' },
      { step: '03', title: 'Build & Integrate', desc: 'Build the automation, connect it to your existing tools, test it thoroughly.' },
      { step: '04', title: 'Monitor & Improve', desc: 'AI gets smarter with use. We monitor performance and continuously improve accuracy.' },
      { step: '05', title: 'Team Training', desc: 'Your team learns to work alongside the AI tools — adoption is everything.' },
    ],
    stats: [
      { value: '25h+', label: 'Avg Hours Saved/Week' },
      { value: '10+', label: 'AI Projects Delivered' },
      { value: '3-8 wks', label: 'Implementation Time' },
      { value: 'Rs. 80K+', label: 'Starting Price' },
    ],
    faq: [
      { q: 'Is AI right for my business?', a: 'If you have repetitive tasks, manual data entry, or customer queries that follow patterns — AI can almost certainly help. Book a free consultation and we\'ll tell you honestly.' },
      { q: 'Is my data safe?', a: 'Yes — we design AI systems where your sensitive data stays within your infrastructure. We never send confidential data to third-party AI services without your explicit approval.' },
      { q: 'How quickly will I see results?', a: 'Most automation projects save hours from day one of going live. ROI is usually visible within the first month.' },
    ],
  },
  'ui-ux-design': {
    heroTagline: 'Great design is not how it looks. It is how it works.',
    whatWeDo: {
      title: 'User Experiences That Convert and Delight',
      desc: 'From discovery and user research to final pixel-perfect Figma handoff, we design experiences that make your users feel great AND drive real business results. We obsess over every interaction — because your users do.',
      imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=700&q=80',
    },
    whyChooseUs: {
      title: 'Why Our Design Process Delivers Results',
      points: [
        'Research-driven — we design for your real users, not assumptions',
        'Complete design systems for consistent UI at scale',
        'Interactive Figma prototypes before development starts',
        'Conversion-focused UX — every screen has a goal',
        'Mobile-first with accessibility standards (WCAG 2.1)',
        'Smooth developer handoff with detailed specs and assets',
      ],
    },
    process: [
      { step: '01', title: 'User Research', desc: 'Understand your users through interviews, surveys, and competitor analysis.' },
      { step: '02', title: 'Information Architecture', desc: 'Map out every screen, flow, and interaction before visual design begins.' },
      { step: '03', title: 'Wireframes', desc: 'Low-fidelity layouts to validate structure and user flows quickly.' },
      { step: '04', title: 'Visual Design', desc: 'High-fidelity, pixel-perfect designs with your brand language and color system.' },
      { step: '05', title: 'Prototyping & Handoff', desc: 'Interactive Figma prototypes plus developer-ready specs, assets, and tokens.' },
    ],
    stats: [
      { value: '30+', label: 'Products Designed' },
      { value: '+35%', label: 'Avg Conversion Lift' },
      { value: '2-6 wks', label: 'Delivery Time' },
      { value: 'Rs. 40K+', label: 'Starting Price' },
    ],
    faq: [
      { q: 'Do you only do design or development too?', a: 'We do both — design first, then we can develop it too. Or we hand off the Figma files to your own development team. Your choice.' },
      { q: 'What if I already have a brand?', a: 'Great — we work within your brand guidelines. If you don\'t have them yet, we can create a design system from scratch.' },
      { q: 'How many revisions do we get?', a: 'We work collaboratively throughout — not in rounds of feedback. You review every step, so the final design is never a surprise.' },
    ],
  },
  'digital-marketing': {
    heroTagline: 'The best product in the world still needs the right audience.',
    whatWeDo: {
      title: 'Data-Driven Marketing That Brings Real Customers',
      desc: 'We run marketing campaigns that drive the right traffic — people who are actually looking for what you sell. No vanity metrics. No inflated reports. Just measurable growth in leads, sales, and revenue.',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80',
    },
    whyChooseUs: {
      title: 'Why Our Marketing Actually Works',
      points: [
        'Google Ads & Meta Ads certified specialists',
        'SEO that ranks for keywords your customers actually search',
        'Monthly reporting with real numbers — no fluff',
        'A/B testing every campaign for maximum ROI',
        'Content that builds authority and drives organic traffic',
        'Pakistan market experts — we know the local audience',
      ],
    },
    process: [
      { step: '01', title: 'Business & Audience Audit', desc: 'Understand your business, competitors, and the Pakistani digital landscape.' },
      { step: '02', title: 'Strategy & Channel Mix', desc: 'Build a custom marketing plan — right channels, right budget, right message.' },
      { step: '03', title: 'Campaign Launch', desc: 'Set up tracking, create ads and content, launch campaigns with precision targeting.' },
      { step: '04', title: 'Monitor & Optimize', desc: 'Daily monitoring, weekly optimizations. We kill what doesn\'t work and scale what does.' },
      { step: '05', title: 'Monthly Reports', desc: 'Clear, honest monthly reports: traffic, leads, conversions, cost per acquisition.' },
    ],
    stats: [
      { value: '20+', label: 'Brands Grown' },
      { value: '3x', label: 'Avg ROI Delivered' },
      { value: 'Monthly', label: 'Retainer Model' },
      { value: 'Rs. 35K+', label: 'Starting/Month' },
    ],
    faq: [
      { q: 'How long before I see results?', a: 'Paid ads (Google/Meta) start driving traffic in days. SEO takes 2-3 months to build momentum but delivers long-term, compounding results.' },
      { q: 'Is there a minimum contract length?', a: 'We recommend a minimum 3-month engagement for fair results, but we work month-to-month after that. No long lock-ins.' },
      { q: 'Do you work with small budgets?', a: 'Yes — we work with ad budgets starting from Rs. 20,000/month and scale as results grow. We\'re transparent about what\'s realistic.' },
    ],
  },
  'qa-testing': {
    heroTagline: 'Catch bugs before your users do — ship every release with complete confidence.',
    whatWeDo: {
      title: 'Comprehensive Manual & Automated QA',
      desc: 'We test your web apps, mobile apps, and APIs end-to-end across real devices and browsers. From functional and regression testing to Playwright automation and load testing, we make sure your product is rock-solid.',
      imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&q=80',
    },
    whyChooseUs: {
      title: 'Why Businesses Trust Our QA Engineers',
      points: [
        'Full test coverage across web, iOS, Android & APIs',
        'Automated E2E test suites with Playwright & Cypress',
        'Detailed bug reports with steps, screenshots & videos',
        'Performance, load & security vulnerability testing',
        'Seamless CI/CD integration for every deployment',
        'Dedicated QA lead aligned with your sprint cycle',
      ],
    },
    process: [
      { step: '01', title: 'Requirements & Audit', desc: 'We review your product specs, user flows, and high-risk areas to craft a complete test plan.' },
      { step: '02', title: 'Test Case Design', desc: 'Structured test scenarios covering happy paths, edge cases, and negative flows.' },
      { step: '03', title: 'Manual & Auto Testing', desc: 'Cross-browser, mobile device, API, and automated regression execution.' },
      { step: '04', title: 'Bug Triage & Retest', desc: 'Clear priority-tagged reports for your devs, followed by rapid verification fixes.' },
      { step: '05', title: 'Sign-Off & CI/CD', desc: 'Final release readiness report and automated checks running on every push.' },
    ],
    stats: [
      { value: '99.9%', label: 'Crash-Free Releases' },
      { value: '500+', label: 'Test Cases / App' },
      { value: '1-4 wks', label: 'Turnaround Time' },
      { value: 'Rs. 30K+', label: 'Starting Price' },
    ],
    faq: [
      { q: 'Can you test an app built by another team?', a: 'Yes — we regularly audit and test existing web and mobile applications built by external teams or agencies.' },
      { q: 'Do you provide automated testing?', a: 'Yes — we build maintainable E2E automation suites using Playwright or Cypress integrated into your GitHub CI/CD.' },
      { q: 'How do you report bugs?', a: 'Every bug comes with clear reproduction steps, expected vs. actual results, severity level, and screen recordings.' },
    ],
  },
};

export default function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const service = contentData.services.find((s) => s.id === id);
  if (!service) return notFound();

  const extra = serviceExtras[id];
  const Icon = iconMap[service.icon] || Code2;
  const serviceIndex = contentData.services.findIndex((s) => s.id === id);
  const nextService = contentData.services[(serviceIndex + 1) % contentData.services.length];
  const prevService = contentData.services[(serviceIndex - 1 + contentData.services.length) % contentData.services.length];

  return (
    <>
      {/* ── HERO SECTION ── */}
      <section style={{
        padding: '130px 0 70px',
        background: 'linear-gradient(135deg, #060b18 0%, #0d1733 60%, #060b18 100%)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute', top: '50%', left: '30%',
          transform: 'translate(-50%,-50%)',
          width: '700px', height: '500px',
          background: `radial-gradient(ellipse, ${service.color}10 0%, transparent 70%)`,
          pointerEvents: 'none',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          {/* Breadcrumb */}
          <Link href="/services" style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            color: 'rgba(255,255,255,0.4)', textDecoration: 'none',
            fontSize: '13px', marginBottom: '28px',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = service.color}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'}
          >
            <ArrowLeft size={14} /> All Services
            <ChevronRight size={12} style={{ opacity: 0.4 }} />
            <span style={{ color: 'rgba(255,255,255,0.6)' }}>{service.title}</span>
          </Link>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            {/* Left: Text */}
            <div>
              {/* Category badge */}
              <div className="pill-badge" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '6px 14px', borderRadius: '50px', marginBottom: '20px',
                background: `${service.color}15`, border: `1px solid ${service.color}30`,
              }}>
                <Icon size={14} color={service.color} />
                <span style={{ color: service.color, fontSize: '12px', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                  {service.title}
                </span>
              </div>

              <h1 style={{
                fontSize: 'clamp(32px, 5vw, 60px)', fontWeight: 900,
                color: '#ffffff', letterSpacing: '-2px', lineHeight: 1.08,
                marginBottom: '20px',
              }}>
                {extra?.heroTagline || service.title}
              </h1>

              <p style={{
                fontSize: '17px', color: 'rgba(255,255,255,0.55)',
                lineHeight: '1.75', marginBottom: '32px', maxWidth: '480px',
              }}>
                {service.shortDesc}
              </p>

              {/* Meta info */}
              <div style={{ display: 'flex', gap: '24px', marginBottom: '36px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.55)', fontSize: '14px' }}>
                  <Clock size={16} color={service.color} /> {service.deliveryTime}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.55)', fontSize: '14px' }}>
                  <Tag size={16} color={service.color} /> From {service.startingPrice}
                </div>
              </div>

              {/* CTA Buttons */}
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn-primary">
                  Get a Free Quote <ArrowRight size={16} />
                </Link>
                <a href="https://wa.me/923154863847" target="_blank" rel="noopener noreferrer" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  padding: '14px 28px', borderRadius: '50px', textDecoration: 'none',
                  background: 'rgba(37,211,102,0.08)', border: '1.5px solid rgba(37,211,102,0.3)',
                  color: '#25D366', fontWeight: 600, fontSize: '15px',
                }}>
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Right: Hero image */}
            <div style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', boxShadow: `0 30px 80px ${service.color}20` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={extra?.whatWeDo.imageUrl || service.image}
                alt={service.title}
                style={{ width: '100%', height: '380px', objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: `linear-gradient(135deg, ${service.color}20 0%, transparent 60%)`,
              }} />
              {/* Floating stats card */}
              {extra && (
                <div style={{
                  position: 'absolute', bottom: '20px', left: '20px',
                  padding: '14px 20px', borderRadius: '16px',
                  background: 'rgba(7,12,26,0.85)', backdropFilter: 'blur(16px)',
                  border: `1px solid ${service.color}25`,
                  display: 'flex', gap: '24px',
                }}>
                  {extra.stats.slice(0,2).map(st => (
                    <div key={st.label} style={{ textAlign: 'center' }}>
                      <div style={{ color: service.color, fontWeight: 900, fontSize: '20px' }}>{st.value}</div>
                      <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', marginTop: '2px' }}>{st.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT WE DO ── */}
      {extra && (
        <section style={{ padding: '90px 0', background: '#070c1a' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '72px', alignItems: 'center' }}>
              {/* Image */}
              <div style={{ borderRadius: '20px', overflow: 'hidden', position: 'relative' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={extra.whatWeDo.imageUrl} alt={extra.whatWeDo.title}
                  style={{ width: '100%', height: '420px', objectFit: 'cover', display: 'block' }} />
                <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to right, ${service.color}18, transparent)` }} />
              </div>
              {/* Text */}
              <div>
                <div style={{ color: service.color, fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
                  What We Do
                </div>
                <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 900, color: '#ffffff', lineHeight: 1.2, letterSpacing: '-1px', marginBottom: '20px' }}>
                  {extra.whatWeDo.title}
                </h2>
                <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.55)', lineHeight: '1.8', marginBottom: '32px' }}>
                  {extra.whatWeDo.desc}
                </p>
                {/* Key features */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                  {service.features.slice(0, 6).map(f => (
                    <div key={f} style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      padding: '10px 14px', borderRadius: '10px',
                      background: `${service.color}08`, border: `1px solid ${service.color}18`,
                    }}>
                      <Check size={14} color={service.color} style={{ flexShrink: 0 }} />
                      <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px' }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── WHY CHOOSE US ── */}
      {extra && (
        <section style={{ padding: '90px 0', background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <div style={{ color: service.color, fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>
                Our Advantage
              </div>
              <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 900, color: '#ffffff', letterSpacing: '-1.5px', lineHeight: 1.1 }}>
                {extra.whyChooseUs.title}
              </h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              {extra.whyChooseUs.points.map((point, i) => (
                <div key={i} style={{
                  padding: '24px', borderRadius: '16px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  display: 'flex', alignItems: 'flex-start', gap: '16px',
                  transition: 'border-color 0.2s, background 0.2s',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${service.color}30`; (e.currentTarget as HTMLElement).style.background = `${service.color}06`; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)'; }}
                >
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0,
                    background: `${service.color}15`, border: `1px solid ${service.color}25`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Check size={16} color={service.color} />
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '14px', lineHeight: '1.6', margin: 0, paddingTop: '6px' }}>{point}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── TECH STACK ── */}
      <section style={{ padding: '80px 0', background: '#070c1a', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ color: service.color, fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>
              Tools & Technologies
            </div>
            <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 900, color: '#ffffff', letterSpacing: '-1px' }}>
              Our Tech Stack
            </h2>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
            {service.technologies.map(tech => (
              <div key={tech} style={{
                padding: '12px 22px', borderRadius: '50px', fontSize: '14px', fontWeight: 700,
                background: `${service.color}10`, color: service.color,
                border: `1px solid ${service.color}25`,
                transition: 'transform 0.2s, background 0.2s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; (e.currentTarget as HTMLElement).style.background = `${service.color}20`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.background = `${service.color}10`; }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      {extra && (
        <section style={{ padding: '90px 0', background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <div style={{ color: service.color, fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>
                How We Work
              </div>
              <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 900, color: '#ffffff', letterSpacing: '-1.5px' }}>
                Our Process
              </h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
              {extra.process.map((step, i) => (
                <div key={i} style={{
                  padding: '28px 24px', borderRadius: '20px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  position: 'relative', overflow: 'hidden',
                }}>
                  <div style={{
                    position: 'absolute', top: '-10px', right: '20px',
                    fontSize: '64px', fontWeight: 900, color: `${service.color}08`,
                    lineHeight: 1, userSelect: 'none',
                  }}>{step.step}</div>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '12px',
                    background: `${service.color}15`, border: `1px solid ${service.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: '16px',
                  }}>
                    <span style={{ color: service.color, fontWeight: 900, fontSize: '14px' }}>{step.step}</span>
                  </div>
                  <h3 style={{ color: '#ffffff', fontWeight: 700, fontSize: '16px', marginBottom: '10px' }}>{step.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '14px', lineHeight: '1.7', margin: 0 }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── STATS ── */}
      {extra && (
        <section style={{ padding: '70px 0', background: '#070c1a', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
              {extra.stats.map(st => (
                <div key={st.label} style={{
                  textAlign: 'center', padding: '32px 16px', borderRadius: '20px',
                  background: `${service.color}06`,
                  border: `1px solid ${service.color}18`,
                }}>
                  <div style={{ fontSize: '36px', fontWeight: 900, color: service.color, letterSpacing: '-1px', marginBottom: '8px' }}>{st.value}</div>
                  <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px' }}>{st.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── ALL FEATURES ── */}
      <section style={{ padding: '90px 0', background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ color: service.color, fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>
              Full Scope
            </div>
            <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 900, color: '#ffffff', letterSpacing: '-1px' }}>
              Everything Included
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
            {service.features.map(f => (
              <div key={f} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '16px 20px', borderRadius: '14px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}>
                <div style={{
                  width: '28px', height: '28px', borderRadius: '8px', flexShrink: 0,
                  background: `${service.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Check size={14} color={service.color} />
                </div>
                <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '14px' }}>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      {extra && extra.faq && (
        <section style={{ padding: '90px 0', background: '#070c1a', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <div style={{ color: service.color, fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>
                Common Questions
              </div>
              <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 900, color: '#ffffff', letterSpacing: '-1px' }}>
                Frequently Asked Questions
              </h2>
            </div>
            <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {extra.faq.map((item, i) => (
                <div key={i} style={{
                  padding: '24px', borderRadius: '16px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                    <MessageSquare size={18} color={service.color} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <h3 style={{ color: '#ffffff', fontWeight: 700, fontSize: '16px', marginBottom: '10px' }}>{item.q}</h3>
                      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', lineHeight: '1.7', margin: 0 }}>{item.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA BANNER ── */}
      <section style={{ padding: '90px 0', background: `linear-gradient(135deg, #060b18 0%, ${service.color}18 50%, #060b18 100%)`, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{
            width: '72px', height: '72px', borderRadius: '20px', margin: '0 auto 24px',
            background: `${service.color}20`, border: `2px solid ${service.color}40`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon size={32} color={service.color} />
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 4.5vw, 54px)', fontWeight: 900, color: '#ffffff', letterSpacing: '-1.5px', marginBottom: '16px', lineHeight: 1.1 }}>
            Ready to get started?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '17px', maxWidth: '480px', margin: '0 auto 36px', lineHeight: 1.7 }}>
            Tell us about your project and get a free consultation and quote — usually within 24 hours
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              padding: '16px 40px', borderRadius: '50px', textDecoration: 'none',
              background: `linear-gradient(135deg, ${service.color}, #00D4FF)`,
              color: '#ffffff', fontWeight: 700, fontSize: '16px',
              boxShadow: `0 12px 40px ${service.color}40`,
            }}>
              Start a Project <ArrowRight size={18} />
            </Link>
            <Link href="/case-studies" style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              padding: '16px 36px', borderRadius: '50px', textDecoration: 'none',
              background: 'transparent', color: '#ffffff', fontWeight: 600, fontSize: '16px',
              border: '1.5px solid rgba(255,255,255,0.3)',
            }}>
              See Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* ── NAVIGATE SERVICES ── */}
      <section style={{ padding: '48px 0 64px', background: '#070c1a', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Link href={`/services/${prevService.id}`} style={{
              padding: '20px 24px', borderRadius: '16px',
              background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
              textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '14px',
              transition: 'border-color 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.15)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'}
            >
              <ArrowLeft size={20} color={service.color} style={{ flexShrink: 0 }} />
              <div>
                <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '11px', marginBottom: '3px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Previous Service</div>
                <div style={{ color: '#ffffff', fontWeight: 700, fontSize: '15px' }}>{prevService.title}</div>
              </div>
            </Link>
            <Link href={`/services/${nextService.id}`} style={{
              padding: '20px 24px', borderRadius: '16px',
              background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
              textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '14px',
              transition: 'border-color 0.2s', textAlign: 'right',
            }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.15)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'}
            >
              <div>
                <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '11px', marginBottom: '3px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Next Service</div>
                <div style={{ color: '#ffffff', fontWeight: 700, fontSize: '15px' }}>{nextService.title}</div>
              </div>
              <ArrowRight size={20} color={service.color} style={{ flexShrink: 0 }} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
