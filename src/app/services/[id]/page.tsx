'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  LayoutDashboard,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import contentData from '@/data/content.json';
import { TechStackTabs } from '@/components/sections/TechStackTabs';

interface ServiceExtra {
  heroSubtitle: string;
  aboutHeading: string;
  aboutDesc: string;
  collageTop: string;
  collageBottom: string;
  highlights: [string, string];
  expertise: { title: string; desc: string }[];
  faq: { q: string; a: string }[];
}

const serviceExtras: Record<string, ServiceExtra> = {
  'web-development': {
    heroSubtitle:
      'Expand your reach to a global audience, unlock new growth opportunities, and broaden your business operations with our custom web application solutions.',
    aboutHeading: 'Best Web Application Services Company',
    aboutDesc:
      'SoftExpertCode offers state-of-the-art web application development that guarantees an exceptional user experience, combining functionality with visually stunning design. Our software experts take utmost care in making your application user-friendly, reliable, and scalable for global growth.',
    collageTop:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&q=80',
    collageBottom:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=80',
    highlights: ['Responsive Design', 'Dashboard Metrics'],
    expertise: [
      {
        title: 'Next.js & React',
        desc: 'SoftExpertCode builds blazing-fast, SEO-ready web applications with modern React and Next.js architectures tailored to your business goals.',
      },
      {
        title: 'CMS Development',
        desc: 'We specialize in custom CMS development, providing secure, optimized, and flexible systems that make content management effortless.',
      },
      {
        title: 'ERP System',
        desc: 'We deliver custom ERP solutions to streamline and integrate your business processes, enhancing performance and real-time visibility.',
      },
      {
        title: 'CRM Solutions',
        desc: 'Custom CRM platforms that boost output, organize leads, and improve client relationships built around your exact sales workflow.',
      },
    ],
    faq: [
      {
        q: 'What makes a web app unique compared to a regular website?',
        a: 'A web app is interactive software accessed through a browser with real-time dashboards, user accounts, APIs, and business workflows — not just static pages.',
      },
      {
        q: 'How long does web app development take?',
        a: 'Most custom websites take 3–6 weeks, while full-featured SaaS or enterprise web applications take 6–12 weeks depending on scope.',
      },
      {
        q: 'What affects the cost of a web app?',
        a: 'Complexity of features, third-party integrations, custom UI/UX design, and backend architecture determine the final investment.',
      },
      {
        q: 'Why should I choose your team?',
        a: 'We combine senior Next.js/Node.js engineers, transparent pricing, weekly demos, and post-launch support so you always ship on time.',
      },
      {
        q: 'Do you offer support after development?',
        a: 'Yes! Every project includes post-launch support, performance monitoring, and optional monthly maintenance retainers.',
      },
    ],
  },
  'mobile-app': {
    heroSubtitle:
      'Build fast, intuitive iOS & Android applications that delight your users, drive engagement, and scale seamlessly across every mobile device.',
    aboutHeading: 'Best Mobile App Development Company',
    aboutDesc:
      'SoftExpertCode builds native and cross-platform mobile apps with React Native and Flutter. From smooth animations and offline support to App Store & Play Store deployment, we engineer mobile experiences customers love opening every day.',
    collageTop:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=700&q=80',
    collageBottom:
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=700&q=80',
    highlights: ['iOS & Android', 'Offline & Push Ready'],
    expertise: [
      {
        title: 'React Native Apps',
        desc: 'Share a single high-performance codebase across iOS and Android without compromising native speed or smooth animations.',
      },
      {
        title: 'Flutter Development',
        desc: 'Pixel-perfect, 60fps mobile applications crafted with Flutter for expressive UI and rapid cross-platform delivery.',
      },
      {
        title: 'Backend & API Sync',
        desc: 'Secure REST & GraphQL APIs, real-time notifications, and encrypted cloud sync built for mobile reliability.',
      },
      {
        title: 'Store Launch & ASO',
        desc: 'End-to-end Apple App Store and Google Play Store submission, compliance checks, and launch optimization.',
      },
    ],
    faq: [
      {
        q: 'Should I build with React Native, Flutter, or Native?',
        a: 'For 90% of startups and businesses, React Native or Flutter delivers native-grade speed on both iOS and Android at nearly half the cost and time.',
      },
      {
        q: 'Will you publish the app to App Store and Play Store?',
        a: 'Yes, we handle the full store submission, screenshots, privacy declarations, and review process under your developer accounts.',
      },
      {
        q: 'How long does it take to launch a mobile app?',
        a: 'An MVP typically takes 6–8 weeks, while full-scale multi-role mobile platforms take 10–16 weeks.',
      },
      {
        q: 'Can you integrate payment gateways and live tracking?',
        a: 'Yes — we integrate Stripe, JazzCash, EasyPaisa, Google Maps live tracking, and real-time chat/notifications.',
      },
      {
        q: 'Do I get full ownership of the source code?',
        a: '100% yes. All repositories, designs, and intellectual property belong completely to you upon handover.',
      },
    ],
  },
  'custom-software': {
    heroSubtitle:
      'Eliminate manual bottlenecks with custom enterprise software, ERP/CRM systems, and scalable SaaS platforms built around your exact workflow.',
    aboutHeading: 'Best Custom Software Engineering Partner',
    aboutDesc:
      'Off-the-shelf tools force your team to adapt to rigid templates. SoftExpertCode architects tailored software solutions from the ground up — connecting your departments, automating reporting, and scaling reliably as your business grows.',
    collageTop:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&q=80',
    collageBottom:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=700&q=80',
    highlights: ['Scalable Architecture', 'Role-Based Security'],
    expertise: [
      {
        title: 'SaaS Platforms',
        desc: 'Multi-tenant SaaS products with subscription billing, analytics dashboards, and enterprise-grade uptime.',
      },
      {
        title: 'ERP & Inventory',
        desc: 'Unified operations platforms tracking procurement, warehouse stock, payroll, and multi-branch accounting.',
      },
      {
        title: 'Legacy Modernization',
        desc: 'Upgrade outdated desktop or slow legacy tools into fast, cloud-native web applications with zero data loss.',
      },
      {
        title: 'API Integrations',
        desc: 'Connect payment gateways, accounting software, CRMs, and logistics providers into one seamless pipeline.',
      },
    ],
    faq: [
      {
        q: 'Why choose custom software over off-the-shelf SaaS?',
        a: 'Custom software fits your exact business rules with zero per-user licensing fees and complete control over features and data.',
      },
      {
        q: 'Can you migrate our existing Excel or legacy database?',
        a: 'Yes — we safely clean, map, and migrate your historical records into a modern PostgreSQL or MongoDB database.',
      },
      {
        q: 'How do you ensure data security?',
        a: 'We implement role-based access control, encrypted connections, secure authentication, and automated daily backups.',
      },
      {
        q: 'Can we start with Phase 1 and expand later?',
        a: 'Absolutely. We build modular architectures so you can launch core features fast and add modules over time.',
      },
      {
        q: 'Do you sign NDAs?',
        a: 'Yes, we sign a mutual NDA before reviewing any proprietary workflows or business data.',
      },
    ],
  },
  'ai-automation': {
    heroSubtitle:
      'Automate repetitive workflows, deploy intelligent AI chatbots, and turn your business data into smart decisions that save hours every single day.',
    aboutHeading: 'Best AI & Automation Solutions Agency',
    aboutDesc:
      'SoftExpertCode brings practical AI into your daily operations. Whether you need a 24/7 WhatsApp & web support assistant trained on your catalog or automated back-office workflows, we build reliable AI systems with measurable ROI.',
    collageTop:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=700&q=80',
    collageBottom:
      'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=700&q=80',
    highlights: ['24/7 AI Assistants', 'Workflow Automation'],
    expertise: [
      {
        title: 'Custom AI Chatbots',
        desc: 'Intelligent web and WhatsApp assistants trained on your docs, FAQs, and product catalog with CRM handoff.',
      },
      {
        title: 'Process Automation',
        desc: 'Connect CRM, email, invoicing, and Slack/Sheets using n8n, Make, or custom Python workers to eliminate manual entry.',
      },
      {
        title: 'RAG & Knowledge AI',
        desc: 'Private document search and instant Q&A over your company PDFs, contracts, and internal databases.',
      },
      {
        title: 'AI Analytics & Insights',
        desc: 'Automated forecasting, lead scoring, and executive summaries delivered straight to your dashboard.',
      },
    ],
    faq: [
      {
        q: 'How can AI automation save my business money?',
        a: 'Automating lead qualification, customer support, and data entry typically saves teams 20+ hours per week and speeds up response times.',
      },
      {
        q: 'Is our company data kept private?',
        a: 'Yes — we use private vector databases and enterprise API configurations so your proprietary data is never used to train public models.',
      },
      {
        q: 'Can the AI chatbot connect to WhatsApp and our website?',
        a: 'Yes, we deploy unified AI agents across your website widget, WhatsApp Business API, and Instagram/Messenger.',
      },
      {
        q: 'How fast can an AI workflow be deployed?',
        a: 'Most AI chatbots and workflow automations go live in 2–4 weeks.',
      },
      {
        q: 'Do you provide ongoing tuning and monitoring?',
        a: 'Yes, we monitor accuracy, token costs, and fallback rules continuously after launch.',
      },
    ],
  },
  'ui-ux-design': {
    heroSubtitle:
      'Craft intuitive, high-converting digital experiences that make every click effortless and turn first-time visitors into loyal customers.',
    aboutHeading: 'Best UI/UX Design Studio',
    aboutDesc:
      'Great software starts with human-centered design. SoftExpertCode designs clean, modern web and mobile interfaces in Figma — complete with interactive prototypes, design systems, and developer-ready handoffs.',
    collageTop:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=700&q=80',
    collageBottom:
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=700&q=80',
    highlights: ['Figma Prototypes', 'Conversion Focused'],
    expertise: [
      {
        title: 'Product UI/UX',
        desc: 'End-to-end user journeys, wireframes, and high-fidelity screens for SaaS, e-commerce, and mobile apps.',
      },
      {
        title: 'Design Systems',
        desc: 'Reusable component libraries, typography scales, and color tokens that keep your product consistent as it scales.',
      },
      {
        title: 'Interactive Prototypes',
        desc: 'Clickable Figma prototypes so you can test flows with real users before writing a single line of code.',
      },
      {
        title: 'UX Audits & Redesign',
        desc: 'Identify drop-off points in your existing site or app and redesign key flows to boost conversion rates.',
      },
    ],
    faq: [
      {
        q: 'What deliverables do I receive?',
        a: 'Organized Figma source files, clickable prototypes, component libraries, and export-ready assets for developers.',
      },
      {
        q: 'Can you redesign our existing website or app?',
        a: 'Yes — we audit your current UX, modernize the visual language, and improve mobile responsiveness and conversions.',
      },
      {
        q: 'Do you also develop the designs you create?',
        a: 'Yes! Our frontend engineers can build your approved Figma designs in Next.js, React, or Flutter with pixel-level accuracy.',
      },
      {
        q: 'How many revisions are included?',
        a: 'We work iteratively in sprints with unlimited feedback rounds during the design phase until you love every screen.',
      },
      {
        q: 'How long does a UI/UX project take?',
        a: 'Landing pages take 1–2 weeks; full web or mobile app design systems take 3–6 weeks.',
      },
    ],
  },
  'digital-marketing': {
    heroSubtitle:
      'Reach the right audience, outrank competitors on Google, and multiply your ROI with data-backed SEO and performance marketing campaigns.',
    aboutHeading: 'Best Digital Marketing & Growth Agency',
    aboutDesc:
      'Building a great product is only half the battle — getting customers to find and trust you is the other half. SoftExpertCode combines technical SEO, Google & Meta Ads, and conversion optimization to deliver measurable leads and revenue.',
    collageTop:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80',
    collageBottom:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80',
    highlights: ['Technical SEO', 'ROI-Focused Ads'],
    expertise: [
      {
        title: 'Search Engine (SEO)',
        desc: 'On-page, technical, and authority-building SEO strategies designed to win high-intent Google rankings.',
      },
      {
        title: 'Google & Meta Ads',
        desc: 'Targeted search, display, and social ad campaigns with A/B tested creatives and strict cost-per-lead tracking.',
      },
      {
        title: 'Content & Branding',
        desc: 'Compelling landing page copy, blog strategies, and social media visuals that build lasting brand authority.',
      },
      {
        title: 'Analytics & CRO',
        desc: 'GA4 conversion tracking, heatmaps, and funnel optimization so every marketing rupee works harder.',
      },
    ],
    faq: [
      {
        q: 'How soon will we see results from marketing?',
        a: 'Paid Google & Meta campaigns generate traffic and leads within days; SEO builds compounding organic traffic over 2–3 months.',
      },
      {
        q: 'Do we get transparent monthly reports?',
        a: 'Yes — you get clear weekly/monthly reports showing spend, clicks, cost per lead, and real ROI.',
      },
      {
        q: 'Can you work with small or growing ad budgets?',
        a: 'Yes, we tailor campaigns for startups and growing businesses and scale budgets only as ROI is proven.',
      },
      {
        q: 'Do you manage social media content as well?',
        a: 'Yes, we handle creative design, copywriting, scheduling, and paid boosting across Instagram, Facebook, and LinkedIn.',
      },
      {
        q: 'Is there a long-term lock-in contract?',
        a: 'No long lock-ins — we operate on transparent monthly retainers focused on delivering results.',
      },
    ],
  },
  'qa-testing': {
    heroSubtitle:
      'Ship bug-free web and mobile releases with complete confidence through thorough manual, automated, API, and performance testing.',
    aboutHeading: 'Best QA & Software Testing Company',
    aboutDesc:
      'A single production bug can cost you customers and credibility. SoftExpertCode’s QA engineers test every user journey, edge case, API endpoint, and device resolution — integrating automated Playwright & Cypress suites into your CI/CD.',
    collageTop:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&q=80',
    collageBottom:
      'https://images.unsplash.com/photo-1551434678-e076c223a692?w=700&q=80',
    highlights: ['Manual & E2E Auto', '99.9% Crash-Free'],
    expertise: [
      {
        title: 'Manual & Exploratory',
        desc: 'Human-led usability, edge-case, and cross-device testing on real iOS, Android, and desktop browsers.',
      },
      {
        title: 'E2E Test Automation',
        desc: 'Maintainable Playwright and Cypress regression suites that catch breaking changes before they reach production.',
      },
      {
        title: 'API & Load Testing',
        desc: 'Automated Postman/Newman API verification and JMeter load testing to ensure stability under peak traffic.',
      },
      {
        title: 'CI/CD Quality Gates',
        desc: 'Seamless GitHub Actions integration so every pull request is automatically verified before deployment.',
      },
    ],
    faq: [
      {
        q: 'Can you test an app built by another development team?',
        a: 'Yes — we regularly perform independent QA audits and regression testing on products built by external teams.',
      },
      {
        q: 'What tools do you use for test automation?',
        a: 'We primarily use Playwright, Cypress, Selenium, Postman, and Jest integrated directly with GitHub CI/CD.',
      },
      {
        q: 'How are bugs documented and shared?',
        a: 'Every issue includes reproduction steps, expected vs. actual behavior, severity tag, screenshots, and screen recordings.',
      },
      {
        q: 'How fast can you start a QA audit?',
        a: 'We can review your app and begin executing test cases within 24–48 hours.',
      },
      {
        q: 'Do you offer ongoing sprint QA?',
        a: 'Yes, you can hire a dedicated QA engineer to test every sprint and release alongside your developers.',
      },
    ],
  },
};

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const service = contentData.services.find((s) => s.id === id);
  if (!service) return notFound();

  const extra = serviceExtras[id] || serviceExtras['web-development'];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* ═══════════════ 1. HERO SECTION ═══════════════ */}
      <section
        style={{
          padding: '132px 0 84px',
          background:
            'radial-gradient(circle at 18% 55%, rgba(67, 97, 238, 0.22) 0%, transparent 45%), radial-gradient(circle at 78% 45%, rgba(77, 217, 229, 0.14) 0%, transparent 45%), #060b18',
          borderBottom: '1px solid rgba(77, 217, 229, 0.35)',
          overflow: 'hidden',
        }}
      >
        <div className="container">
          <div className="svc-hero-grid">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="svc-hero-title">
                {service.title}
                <br />
                Services
              </h1>
              <p className="svc-hero-desc">{extra.heroSubtitle}</p>
              <Link href="/contact" className="svc-connect-btn">
                Connect Now
              </Link>
            </motion.div>

            {/* Right Isometric Vector Illustration (Logo Colors) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: 'flex', justifyContent: 'center' }}
            >
              <svg
                width="380"
                height="320"
                viewBox="0 0 420 350"
                fill="none"
                aria-hidden="true"
                style={{ maxWidth: '100%', height: 'auto' }}
              >
                {/* Base circular platform */}
                <ellipse cx="210" cy="248" rx="158" ry="82" fill="rgba(255,255,255,0.92)" />
                <ellipse cx="210" cy="248" rx="146" ry="74" fill="#eef3ff" />

                {/* Floating clouds & gears */}
                <path
                  d="M170 46c0-9 8-16 17-16 7 0 13 4 15 10 8 1 14 7 14 15 0 8-7 15-16 15h-28c-8 0-14-6-14-14 0-5 5-10 12-10z"
                  fill="#ffffff"
                  opacity="0.92"
                />
                <path
                  d="M322 72c0-7 6-13 14-13 5 0 10 3 12 8 6 1 11 6 11 12 0 7-6 12-13 12h-22c-6 0-11-5-11-11 0-4 4-8 9-8z"
                  fill="#4DD9E5"
                  opacity="0.85"
                />
                <circle cx="96" cy="96" r="14" stroke="#FFB347" strokeWidth="4" strokeDasharray="6 4" />
                <circle cx="122" cy="74" r="9" stroke="#4DD9E5" strokeWidth="3" strokeDasharray="4 3" />

                {/* Main isometric monitor */}
                <polygon points="116,120 278,48 278,184 116,256" fill="#0d1b3e" stroke="#4DD9E5" strokeWidth="3" />
                <polygon points="126,130 268,66 268,174 126,238" fill="#152060" />

                {/* UI blocks inside monitor */}
                <polygon points="136,142 198,114 198,164 136,192" fill="#4361EE" />
                <polygon points="208,110 258,88 258,136 208,158" fill="#4DD9E5" opacity="0.9" />
                <polygon points="136,202 258,148 258,166 136,220" fill="#FFB347" opacity="0.95" />

                {/* Code badge */}
                <rect x="236" y="182" width="44" height="32" rx="6" fill="#0d1b3e" stroke="#4DD9E5" strokeWidth="2" />
                <text x="246" y="203" fill="#4DD9E5" fontSize="14" fontWeight="800" fontFamily="monospace">
                  &lt;/&gt;
                </text>

                {/* Secondary side screen */}
                <polygon points="292,110 348,85 348,148 292,173" fill="#1b2a6b" stroke="#4361EE" strokeWidth="2" />
                <line x1="302" y1="126" x2="338" y2="110" stroke="#4DD9E5" strokeWidth="3" strokeLinecap="round" />
                <line x1="302" y1="142" x2="330" y2="129" stroke="#FFB347" strokeWidth="3" strokeLinecap="round" />

                {/* Developer 1 (standing left) */}
                <circle cx="170" cy="186" r="11" fill="#0d1b3e" />
                <path d="M158 202c0-7 5-11 12-11s12 4 12 11v34h-24v-34z" fill="#4361EE" />
                <rect x="160" y="236" width="9" height="38" rx="4" fill="#0d1b3e" />
                <rect x="172" y="236" width="9" height="38" rx="4" fill="#0d1b3e" />

                {/* Developer 2 (sitting right with laptop) */}
                <ellipse cx="294" cy="246" rx="28" ry="20" fill="#4361EE" opacity="0.3" />
                <circle cx="294" cy="186" r="11" fill="#FFB347" />
                <path d="M280 202c0-7 6-11 14-11s14 4 14 11v26h-28v-26z" fill="#4DD9E5" />
                <polygon points="266,222 292,212 304,226 278,236" fill="#0d1b3e" />
              </svg>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════ 2. ABOUT SERVICES SECTION ═══════════════ */}
      <section
        style={{
          padding: '92px 0',
          background:
            'radial-gradient(circle at 72% 45%, rgba(67, 97, 238, 0.14) 0%, transparent 45%), #060b18',
          borderBottom: '1px solid rgba(77, 217, 229, 0.3)',
        }}
      >
        <div className="container">
          <div className="svc-about-grid">
            {/* Left Collage */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="svc-collage-wrap"
            >
              <div className="svc-collage-main">
                <img
                  src={extra.collageTop}
                  alt={service.title}
                  className="svc-collage-img"
                />
              </div>

              <div className="svc-collage-stamp">
                <motion.svg
                  viewBox="0 0 120 120"
                  width="104"
                  height="104"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                  style={{ position: 'absolute', inset: 0 }}
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id={`stampPath-${id}`}
                      d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                    />
                  </defs>
                  <text
                    fill="#ffffff"
                    fontSize="8.3"
                    fontWeight="700"
                    letterSpacing="2.1"
                  >
                    <textPath href={`#stampPath-${id}`} startOffset="0%">
                      {`BEST ${service.title.toUpperCase()} COMPANY • `}
                    </textPath>
                  </text>
                </motion.svg>
                <ArrowUpRight size={22} color="#4DD9E5" style={{ position: 'relative', zIndex: 2 }} />
              </div>

              <div className="svc-collage-sub-wrap">
                <div className="svc-collage-sub">
                  <img
                    src={extra.collageBottom}
                    alt={`${service.title} team`}
                    className="svc-collage-img"
                  />
                </div>
              </div>
            </motion.div>

            {/* Right Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <span className="svc-eyebrow">ABOUT SERVICES</span>
              <h2 className="svc-about-heading">{extra.aboutHeading}</h2>
              <p className="svc-about-desc">{extra.aboutDesc}</p>

              {/* 2 Highlight Boxes */}
              <div className="svc-highlights-row">
                <div className="svc-highlight-box">
                  <div className="svc-highlight-icon">
                    <Layers size={20} color="#ffffff" />
                  </div>
                  <span>{extra.highlights[0]}</span>
                </div>
                <div className="svc-highlight-box">
                  <div className="svc-highlight-icon">
                    <LayoutDashboard size={20} color="#ffffff" />
                  </div>
                  <span>{extra.highlights[1]}</span>
                </div>
              </div>

              {/* 3 Stats */}
              <div className="svc-stats-row">
                <div>
                  <div className="svc-stat-num">3+</div>
                  <div className="svc-stat-label">Years of Experience</div>
                </div>
                <div>
                  <div className="svc-stat-num">100+</div>
                  <div className="svc-stat-label">Projects Delivered</div>
                </div>
                <div>
                  <div className="svc-stat-num">100%</div>
                  <div className="svc-stat-label">Happy Clients</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════ 3. TECHNOLOGIES WE WORK WITH ═══════════════ */}
      <TechStackTabs serviceId={id} />

      {/* ═══════════════ 4. EXPERTISE SECTION ═══════════════ */}
      <section
        style={{
          padding: '88px 0 96px',
          background:
            'radial-gradient(circle at 50% 10%, rgba(67, 97, 238, 0.14) 0%, transparent 48%), #060b18',
          borderTop: '1px solid rgba(77, 217, 229, 0.18)',
          borderBottom: '1px solid rgba(77, 217, 229, 0.35)',
        }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            style={{ textAlign: 'center', marginBottom: '52px' }}
          >
            <span className="svc-eyebrow">EXPERTISE</span>
            <h2 className="svc-section-heading">
              Unmatched Expertise,
              <br />
              Proven Results
            </h2>
          </motion.div>

          <div className="svc-expertise-grid">
            {extra.expertise.map((card, idx) => {
              const Icons = [Globe, Database, Cpu, ShieldCheck];
              const CardIcon = Icons[idx % Icons.length];
              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="svc-expertise-card"
                >
                  <div className="svc-expertise-icon">
                    <CardIcon size={20} color="#4DD9E5" />
                  </div>
                  <h3 className="svc-expertise-title">{card.title}</h3>
                  <p className="svc-expertise-desc">{card.desc}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════ 5. FAQ SECTION ═══════════════ */}
      <section
        style={{
          padding: '92px 0 100px',
          background:
            'radial-gradient(circle at 65% 25%, rgba(67, 97, 238, 0.16) 0%, transparent 45%), #060b18',
        }}
      >
        <div className="container">
          <div className="svc-faq-grid">
            {/* Left Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              style={{ display: 'flex', justifyContent: 'center' }}
            >
              <svg
                width="330"
                height="280"
                viewBox="0 0 360 300"
                fill="none"
                aria-hidden="true"
                style={{ maxWidth: '100%', height: 'auto' }}
              >
                {/* Decorative web lines */}
                <circle cx="195" cy="195" r="85" stroke="rgba(77,217,229,0.16)" strokeWidth="1.5" />
                <circle cx="195" cy="195" r="55" stroke="rgba(67,97,238,0.22)" strokeWidth="1.5" />

                {/* Giant Question Mark */}
                <path
                  d="M175 110c0-36 30-62 68-62 38 0 66 24 66 56 0 26-16 42-38 54-12 7-16 14-16 28v8h-36v-12c0-24 10-38 30-50 15-9 22-16 22-28 0-14-12-24-28-24-18 0-30 11-30 30h-38z"
                  fill="url(#faqGrad)"
                />
                <circle cx="237" cy="232" r="21" fill="url(#faqGrad)" />

                {/* Speech bubble */}
                <rect x="64" y="102" width="44" height="24" rx="12" fill="#152060" stroke="#4DD9E5" strokeWidth="1.8" />
                <circle cx="77" cy="114" r="2.5" fill="#FFB347" />
                <circle cx="86" cy="114" r="2.5" fill="#4DD9E5" />
                <circle cx="95" cy="114" r="2.5" fill="#ffffff" />

                {/* Person sitting with laptop */}
                <circle cx="122" cy="154" r="14" fill="#FFB347" />
                <path d="M98 184c0-14 11-22 24-22s24 8 24 22v32H98v-32z" fill="#4361EE" />
                <rect x="100" y="196" width="46" height="28" rx="4" fill="#e2e8f0" stroke="#0d1b3e" strokeWidth="2" />
                <ellipse cx="123" cy="242" rx="48" ry="12" fill="rgba(77,217,229,0.2)" />

                <defs>
                  <linearGradient id="faqGrad" x1="175" y1="48" x2="309" y2="253" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4DD9E5" />
                    <stop offset="1" stopColor="#4361EE" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            {/* Right Accordion */}
            <div>
              <span className="svc-eyebrow">FAQ</span>
              <h2 className="svc-faq-heading">
                Got Questions? Find Your
                <br />
                Answers Here!
              </h2>

              <div className="svc-faq-list">
                {extra.faq.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="svc-faq-item">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className={`svc-faq-q ${isOpen ? 'open' : ''}`}
                        aria-expanded={isOpen}
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          size={18}
                          style={{
                            flexShrink: 0,
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.25s ease',
                          }}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                            style={{ overflow: 'hidden' }}
                          >
                            <p className="svc-faq-a">{item.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .svc-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: 48px;
          align-items: center;
        }
        .svc-hero-title {
          font-size: clamp(32px, 4.5vw, 48px);
          font-weight: 900;
          color: #ffffff;
          line-height: 1.15;
          letter-spacing: -1px;
          margin-bottom: 18px;
        }
        .svc-hero-desc {
          font-size: 15.5px;
          color: rgba(255, 255, 255, 0.78);
          line-height: 1.7;
          max-width: 490px;
          margin-bottom: 28px;
        }
        .svc-connect-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 13px 32px;
          border-radius: 100px;
          background: linear-gradient(135deg, #4361EE 0%, #4DD9E5 100%);
          color: #ffffff;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 8px 24px rgba(67, 97, 238, 0.35);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .svc-connect-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(77, 217, 229, 0.45);
        }

        /* About Section */
        .svc-about-grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 56px;
          align-items: center;
        }
        .svc-collage-wrap {
          position: relative;
          width: 100%;
          max-width: 460px;
          height: 460px;
          margin: 0 auto;
        }
        .svc-collage-main {
          width: 345px;
          height: 365px;
          border-radius: 26px;
          overflow: hidden;
          border: 2px solid rgba(77, 217, 229, 0.45);
          box-shadow: 0 22px 54px rgba(0, 0, 0, 0.48);
        }
        .svc-collage-sub-wrap {
          position: absolute;
          right: 0;
          bottom: 0;
          width: 248px;
          height: 230px;
          padding: 4px;
          border-radius: 22px;
          background: linear-gradient(135deg, #4DD9E5 0%, #4361EE 100%);
          clip-path: polygon(16% 0, 100% 0, 100% 84%, 84% 100%, 0 100%, 0 16%);
          box-shadow: 0 20px 48px rgba(67, 97, 238, 0.35);
          z-index: 4;
        }
        .svc-collage-sub {
          width: 100%;
          height: 100%;
          border-radius: 18px;
          overflow: hidden;
          clip-path: polygon(16% 0, 100% 0, 100% 84%, 84% 100%, 0 100%, 0 16%);
          background: #0d1b3e;
        }
        .svc-collage-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }
        .svc-collage-stamp {
          position: absolute;
          top: 6px;
          right: 68px;
          width: 108px;
          height: 108px;
          border-radius: 50%;
          background: #060b18;
          border: 1.5px solid #4DD9E5;
          box-shadow: 0 0 0 12px #060b18;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 5;
        }
        .svc-eyebrow {
          display: inline-block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #4DD9E5;
          margin-bottom: 10px;
        }
        .svc-about-heading {
          font-size: clamp(26px, 3.6vw, 38px);
          font-weight: 900;
          color: #ffffff;
          line-height: 1.18;
          letter-spacing: -0.8px;
          margin-bottom: 16px;
        }
        .svc-about-desc {
          font-size: 14.5px;
          color: rgba(255, 255, 255, 0.74);
          line-height: 1.7;
          margin-bottom: 24px;
        }
        .svc-highlights-row {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 28px;
        }
        .svc-highlight-box {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 18px;
          border-radius: 10px;
          background: linear-gradient(135deg, #4361EE 0%, #00A8CC 100%);
          color: #ffffff;
          font-size: 13.5px;
          font-weight: 700;
          box-shadow: 0 10px 24px rgba(67, 97, 238, 0.25);
        }
        .svc-highlight-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.18);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .svc-stats-row {
          display: flex;
          gap: 44px;
          flex-wrap: wrap;
        }
        .svc-stat-num {
          font-size: 26px;
          font-weight: 900;
          color: #ffffff;
          line-height: 1.1;
        }
        .svc-stat-label {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.65);
          margin-top: 4px;
        }

        /* Expertise */
        .svc-section-heading {
          font-size: clamp(28px, 4vw, 40px);
          font-weight: 900;
          color: #ffffff;
          line-height: 1.18;
          letter-spacing: -0.8px;
        }
        .svc-expertise-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }
        .svc-expertise-card {
          padding: 26px 22px;
          border-radius: 14px;
          background: rgba(21, 32, 96, 0.28);
          border: 1px solid rgba(77, 217, 229, 0.32);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .svc-expertise-card:hover {
          border-color: #4DD9E5;
          box-shadow: 0 16px 36px rgba(67, 97, 238, 0.24);
        }
        .svc-expertise-icon {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          background: rgba(67, 97, 238, 0.2);
          border: 1px solid rgba(77, 217, 229, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
        }
        .svc-expertise-title {
          font-size: 17px;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 10px;
        }
        .svc-expertise-desc {
          font-size: 13.5px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.72);
        }

        /* FAQ */
        .svc-faq-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.15fr;
          gap: 52px;
          align-items: center;
        }
        .svc-faq-heading {
          font-size: clamp(26px, 3.6vw, 38px);
          font-weight: 900;
          color: #ffffff;
          line-height: 1.2;
          margin-bottom: 24px;
        }
        .svc-faq-list {
          display: flex;
          flex-direction: column;
        }
        .svc-faq-item {
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }
        .svc-faq-q {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 16px 0;
          background: transparent;
          border: none;
          text-align: left;
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
          cursor: pointer;
          font-family: inherit;
          transition: color 0.2s ease;
        }
        .svc-faq-q.open,
        .svc-faq-q:hover {
          color: #4DD9E5;
        }
        .svc-faq-a {
          font-size: 14px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.75);
          padding-bottom: 16px;
        }

        @media (max-width: 1024px) {
          .svc-expertise-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 900px) {
          .svc-hero-grid,
          .svc-about-grid,
          .svc-faq-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .svc-hero-desc {
            margin: 0 auto 28px;
          }
          .svc-highlights-row,
          .svc-stats-row {
            justify-content: center;
          }
          .svc-faq-q {
            text-align: left;
          }
        }
        @media (max-width: 560px) {
          .svc-expertise-grid {
            grid-template-columns: 1fr;
          }
          .svc-collage-wrap {
            max-width: 340px;
            height: 360px;
          }
          .svc-collage-main {
            width: 260px;
            height: 275px;
          }
          .svc-collage-sub-wrap {
            width: 185px;
            height: 172px;
          }
          .svc-collage-stamp {
            right: 34px;
            width: 88px;
            height: 88px;
          }
        }
      `}</style>
    </>
  );
}
