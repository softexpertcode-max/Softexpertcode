export interface ProjectSample {
  title: string;
  desc: string;
  image: string;
  tech: string;
}

export interface ProjectCategory {
  slug: string;
  title: string;
  shortDesc: string;
  heroSubtitle: string;
  samples: ProjectSample[];
}

export const projectCategories: ProjectCategory[] = [
  {
    slug: 'ecommerce',
    title: 'E-Commerce & Retail',
    shortDesc: 'High-converting online stores and multi-vendor marketplaces built for speed and scale.',
    heroSubtitle:
      'SoftExpertCode builds fast, conversion-focused e-commerce platforms that simplify inventory, checkout, and customer retention.',
    samples: [
      {
        title: 'Zayra Fashion Store',
        desc: 'A modern Next.js storefront with instant filtering, size guides, and seamless Stripe & JazzCash checkout for a growing apparel brand.',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
        tech: 'Next.js · Stripe · Tailwind',
      },
      {
        title: 'CartPulse Multi-Vendor',
        desc: 'Complete marketplace platform featuring vendor dashboards, automated payout splits, order tracking, and real-time analytics.',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
        tech: 'React · Node.js · PostgreSQL',
      },
      {
        title: 'FreshMart Grocery App',
        desc: 'Same-day delivery web and mobile app with live rider tracking, smart cart recommendations, and recurring subscription boxes.',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
        tech: 'Flutter · Firebase · REST API',
      },
    ],
  },
  {
    slug: 'restaurant',
    title: 'Restaurant & Food',
    shortDesc: 'Delivered restaurant industry platforms with online ordering, reservations, and POS.',
    heroSubtitle:
      'SoftExpertCode crafts appetizing restaurant websites, table booking systems, and kitchen-ready ordering apps that boost dine-in and delivery.',
    samples: [
      {
        title: 'Saffron & Grill Dining',
        desc: 'Elegant restaurant web platform featuring interactive digital menus, instant table reservations, and private event booking.',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
        tech: 'Next.js · TypeScript · Vercel',
      },
      {
        title: 'QuickBite Ordering Portal',
        desc: 'Commission-free online ordering system with live kitchen display sync, custom meal builders, and instant WhatsApp order alerts.',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
        tech: 'React · Node.js · MongoDB',
      },
      {
        title: 'TableFlow Reservations',
        desc: 'Smart floor-plan management and guest waitlist web application built for multi-branch cafes and fine-dining chains.',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
        tech: 'Next.js · PostgreSQL · Prisma',
      },
    ],
  },
  {
    slug: 'real-estate',
    title: 'Real Estate',
    shortDesc: 'We delivered exceptional real estate portals with map search, virtual tours, and CRM.',
    heroSubtitle:
      'SoftExpertCode empowers agencies and property developers with high-speed listing portals, interactive maps, and automated lead pipelines.',
    samples: [
      {
        title: 'Apex Properties Portal',
        desc: 'Interactive property search platform with map clustering, mortgage calculator, and instant agent tour scheduling.',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
        tech: 'Next.js · Mapbox · PostgreSQL',
      },
      {
        title: 'Skyline Luxury Residences',
        desc: 'High-impact developer showcase with 360-degree virtual floor tours, unit availability matrix, and installment plan estimator.',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
        tech: 'React · Framer Motion · AWS',
      },
      {
        title: 'PropDesk Agency CRM',
        desc: 'Custom real-estate CRM automating client follow-ups, property matching, document vaults, and broker commission tracking.',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
        tech: 'TypeScript · Node.js · Redis',
      },
    ],
  },
  {
    slug: 'healthcare',
    title: 'Healthcare & Clinics',
    shortDesc: 'Secure patient portals, telemedicine apps, and clinic management systems.',
    heroSubtitle:
      'SoftExpertCode builds HIPAA-conscious healthcare platforms that streamline doctor appointments, e-prescriptions, and patient records.',
    samples: [
      {
        title: 'CareConnect Telehealth',
        desc: 'Encrypted video consultation platform allowing patients to book specialists, share lab reports, and receive digital prescriptions.',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
        tech: 'Next.js · WebRTC · PostgreSQL',
      },
      {
        title: 'MedFlow Clinic Suite',
        desc: 'All-in-one clinic operations dashboard managing patient queues, billing, pharmacy stock, and automated SMS reminders.',
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
        tech: 'React · Node.js · Docker',
      },
      {
        title: 'VitalTrack Wellness App',
        desc: 'Cross-platform mobile app for tracking vitals, medication schedules, and lab test history with family account sharing.',
        image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&q=80',
        tech: 'React Native · Firebase · AI',
      },
    ],
  },
  {
    slug: 'education',
    title: 'Education & LMS',
    shortDesc: 'Interactive e-learning platforms, student portals, and self-assessment systems.',
    heroSubtitle:
      'SoftExpertCode helps academies, universities, and EdTech startups deliver engaging courses, live quizzes, and progress analytics.',
    samples: [
      {
        title: 'LearnSphere LMS',
        desc: 'Full-featured learning management system with video lessons, automated quiz grading, certificates, and student leaderboards.',
        image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80',
        tech: 'Next.js · PostgreSQL · AWS S3',
      },
      {
        title: 'SkillPulse Assessment Hub',
        desc: 'Self-assessment and mock exam platform with timed tests, AI-powered weak-topic insights, and detailed performance reports.',
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80',
        tech: 'React · Python · OpenAI',
      },
      {
        title: 'CampusSync Portal',
        desc: 'Unified school and college portal connecting teachers, students, and parents with attendance, fees, and homework tracking.',
        image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80',
        tech: 'TypeScript · Node.js · MongoDB',
      },
    ],
  },
  {
    slug: 'saas-fintech',
    title: 'SaaS & Automation',
    shortDesc: 'Scalable SaaS dashboards, AI workflows, and automated business platforms.',
    heroSubtitle:
      'SoftExpertCode engineers multi-tenant SaaS products and AI-powered automation tools designed for high reliability and rapid growth.',
    samples: [
      {
        title: 'MetricFlow Analytics',
        desc: 'Real-time SaaS intelligence dashboard aggregating revenue, churn, and cohort metrics with automated Slack & email digests.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
        tech: 'Next.js · TypeScript · ClickHouse',
      },
      {
        title: 'AutoBot Support AI',
        desc: 'Custom AI customer support agent trained on company docs, resolving 70%+ of tier-1 tickets automatically with CRM handoff.',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
        tech: 'Python · LangChain · OpenAI',
      },
      {
        title: 'PayLedger Invoicing',
        desc: 'Automated billing and expense-tracking platform for agencies with recurring invoices, tax reports, and multi-currency support.',
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
        tech: 'React · Node.js · Stripe',
      },
    ],
  },
];
