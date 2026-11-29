'use client';

import Link from 'next/link';
import { ArrowRight, TrendingUp, Users, Clock, Star } from 'lucide-react';

const caseStudies = [
  {
    id: 'ecommerce-pk',
    client: 'FashionBrand PK',
    service: 'Web Development',
    serviceColor: '#3B5BFF',
    category: 'E-Commerce',
    headline: 'Online sales tripled in 3 months',
    summary: 'Rebuilt a sluggish WooCommerce store into a blazing-fast Next.js e-commerce platform, optimized for Pakistani shoppers. Result: 3x revenue, 60% faster load time.',
    results: [
      { label: 'Revenue Increase', value: '3x', icon: TrendingUp },
      { label: 'Faster Load', value: '60%', icon: Clock },
      { label: 'Happy Customers', value: '2,000+', icon: Users },
    ],
    tags: ['Next.js', 'React', 'Stripe', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
    gradient: 'linear-gradient(135deg, #1a1a6e 0%, #3B5BFF 100%)',
    duration: '6 weeks',
    rating: 5,
  },
  {
    id: 'ai-onboarding',
    client: 'TechStartup PK',
    service: 'AI & Automation',
    serviceColor: '#FFB347',
    category: 'AI Automation',
    headline: '25+ hours saved every week with AI',
    summary: 'Built a custom AI-powered client onboarding system that automates document collection, verification, and CRM entry. No more manual data entry — ever.',
    results: [
      { label: 'Hours Saved/Week', value: '25+', icon: Clock },
      { label: 'Faster Onboarding', value: '80%', icon: TrendingUp },
      { label: 'Team Productivity', value: '2x', icon: Users },
    ],
    tags: ['OpenAI', 'Python', 'n8n', 'Zapier'],
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
    gradient: 'linear-gradient(135deg, #3d2000 0%, #FFB347 100%)',
    duration: '4 weeks',
    rating: 5,
  },
  {
    id: 'saas-platform',
    client: 'Digital Agency',
    service: 'Custom Software',
    serviceColor: '#10B981',
    category: 'SaaS Product',
    headline: 'Full SaaS platform built from scratch',
    summary: 'Designed and developed a multi-tenant SaaS platform for a digital agency to manage 50+ client campaigns from one dashboard. Fully custom, fully scalable.',
    results: [
      { label: 'Clients Managed', value: '50+', icon: Users },
      { label: 'Time Saved', value: '15h/wk', icon: Clock },
      { label: 'ROI in 6 months', value: '400%', icon: TrendingUp },
    ],
    tags: ['Node.js', 'PostgreSQL', 'React', 'AWS'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80',
    gradient: 'linear-gradient(135deg, #003d2b 0%, #10B981 100%)',
    duration: '12 weeks',
    rating: 5,
  },
  {
    id: 'mobile-delivery',
    client: 'QuickDeliver PK',
    service: 'Mobile App Development',
    serviceColor: '#00D4FF',
    category: 'Mobile App',
    headline: 'Delivery app launched in 6 weeks',
    summary: 'Built a full-featured delivery app (customer + rider + admin) for a local logistics startup. Real-time GPS tracking, push notifications, and seamless payments.',
    results: [
      { label: 'App Store Rating', value: '4.8★', icon: Star },
      { label: 'Daily Active Users', value: '500+', icon: Users },
      { label: 'Launch Time', value: '6 wks', icon: Clock },
    ],
    tags: ['React Native', 'Firebase', 'Expo', 'Google Maps'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80',
    gradient: 'linear-gradient(135deg, #003d4d 0%, #00D4FF 100%)',
    duration: '6 weeks',
    rating: 5,
  },
  {
    id: 'brand-redesign',
    client: 'PropTech Startup',
    service: 'UI/UX Design',
    serviceColor: '#EC4899',
    category: 'UI/UX Design',
    headline: 'Complete product redesign — conversions up 120%',
    summary: 'Redesigned a property listing platform from scratch. New design system, mobile-first approach, and laser-focused UX reduced bounce rate by 45% and doubled lead submissions.',
    results: [
      { label: 'Conversion Rate', value: '+120%', icon: TrendingUp },
      { label: 'Bounce Rate Drop', value: '-45%', icon: Clock },
      { label: 'Leads/Month', value: '2x', icon: Users },
    ],
    tags: ['Figma', 'Framer', 'Design System', 'Prototyping'],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80',
    gradient: 'linear-gradient(135deg, #500030 0%, #EC4899 100%)',
    duration: '3 weeks',
    rating: 5,
  },
  {
    id: 'seo-campaign',
    client: 'LegalDocs.pk',
    service: 'Digital Marketing',
    serviceColor: '#7C3AED',
    category: 'SEO & Marketing',
    headline: 'Page 1 Google ranking in 90 days',
    summary: 'Took a new legal services website from zero online presence to Page 1 Google rankings for 15+ competitive keywords in Pakistan, driving 3,000+ organic visitors/month.',
    results: [
      { label: 'Organic Traffic', value: '3,000+/mo', icon: TrendingUp },
      { label: 'Keywords Ranked', value: '15+', icon: Star },
      { label: 'Lead Cost Drop', value: '-60%', icon: Clock },
    ],
    tags: ['SEO', 'Google Ads', 'Content Marketing', 'Ahrefs'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    gradient: 'linear-gradient(135deg, #2d1066 0%, #7C3AED 100%)',
    duration: '3 months',
    rating: 5,
  },
];

const stats = [
  { value: '100+', label: 'Projects Completed' },
  { value: '50+', label: 'Happy Clients' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '3+', label: 'Years of Excellence' },
];

export default function CaseStudiesPage() {
  return (
    <>
      {/* Hero */}
      <section style={{
        padding: '140px 0 80px',
        background: 'linear-gradient(135deg, #060b18 0%, #0d1a3a 50%, #060b18 100%)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: '800px', height: '600px',
          background: 'radial-gradient(ellipse, rgba(16,185,129,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex', padding: '6px 18px', borderRadius: '50px',
            background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
            marginBottom: '24px',
          }}>
            <span style={{ color: '#10B981', fontSize: '12px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>
              Real Work Real Results
            </span>
          </div>
          <h1 style={{
            fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 900,
            color: '#ffffff', letterSpacing: '-2px', lineHeight: 1.05,
            marginBottom: '20px',
          }}>
            Our Case Studies
          </h1>
          <p style={{
            fontSize: 'clamp(16px, 2vw, 20px)', color: 'rgba(255,255,255,0.55)',
            maxWidth: '580px', margin: '0 auto 48px', lineHeight: 1.7,
          }}>
            See how we have helped Pakistani businesses grow with modern software and smart digital solutions
          </p>

          {/* Stats */}
          <div style={{
            display: 'flex', justifyContent: 'center', flexWrap: 'wrap',
            gap: '32px', marginTop: '16px',
          }}>
            {stats.map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '36px', fontWeight: 900, color: '#10B981', letterSpacing: '-1px' }}>{s.value}</div>
                <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', marginTop: '4px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section style={{ padding: '80px 0 120px', background: '#070c1a' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '32px' }}>
            {caseStudies.map((cs) => {
              const MainIcon = cs.results[0].icon;
              return (
                <article key={cs.id} style={{
                  borderRadius: '20px', overflow: 'hidden',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  display: 'flex', flexDirection: 'column',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 24px 60px rgba(0,0,0,0.4)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
                >
                  {/* Image */}
                  <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cs.image}
                      alt={cs.client}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                      position: 'absolute', inset: 0,
                      background: `linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(7,12,26,0.85) 100%)`,
                    }} />
                    <div style={{
                      position: 'absolute', top: '16px', left: '16px',
                      padding: '5px 12px', borderRadius: '50px',
                      background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)',
                      border: `1px solid ${cs.serviceColor}40`,
                      color: cs.serviceColor, fontSize: '11px', fontWeight: 700,
                      letterSpacing: '0.5px', textTransform: 'uppercase',
                    }}>
                      {cs.category}
                    </div>
                  </div>

                  {/* Body */}
                  <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>
                      {cs.client} · {cs.duration}
                    </div>
                    <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff', lineHeight: 1.3, marginBottom: '12px' }}>
                      {cs.headline}
                    </h2>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', lineHeight: '1.7', marginBottom: '20px', flex: 1 }}>
                      {cs.summary}
                    </p>

                    {/* Results */}
                    <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                      {cs.results.map(r => {
                        const RIcon = r.icon;
                        return (
                          <div key={r.label} style={{
                            flex: 1, padding: '10px 8px', borderRadius: '12px', textAlign: 'center',
                            background: `${cs.serviceColor}08`,
                            border: `1px solid ${cs.serviceColor}20`,
                          }}>
                            <RIcon size={14} color={cs.serviceColor} style={{ margin: '0 auto 4px', display: 'block' }} />
                            <div style={{ color: cs.serviceColor, fontWeight: 800, fontSize: '15px' }}>{r.value}</div>
                            <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '10px', lineHeight: 1.3 }}>{r.label}</div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                      {cs.tags.map(t => (
                        <span key={t} style={{
                          padding: '4px 10px', borderRadius: '50px', fontSize: '11px', fontWeight: 600,
                          background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)',
                          border: '1px solid rgba(255,255,255,0.08)',
                        }}>{t}</span>
                      ))}
                    </div>

                    {/* CTA */}
                    <Link href="/contact" style={{
                      display: 'inline-flex', alignItems: 'center', gap: '8px',
                      color: cs.serviceColor, textDecoration: 'none',
                      fontSize: '14px', fontWeight: 700,
                      transition: 'gap 0.2s ease',
                    }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.gap = '12px'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.gap = '8px'; }}
                    >
                      Start a Similar Project <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div style={{
            marginTop: '80px', textAlign: 'center',
            padding: '60px 32px', borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(59,91,255,0.08) 100%)',
            border: '1px solid rgba(16,185,129,0.15)',
          }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 900, color: '#ffffff', marginBottom: '16px', letterSpacing: '-1px' }}>
              Ready to be our next success story?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '17px', marginBottom: '32px', maxWidth: '480px', margin: '0 auto 32px' }}>
              Tell us about your project and let us show you what we can build together
            </p>
            <Link href="/contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              padding: '16px 40px', borderRadius: '50px', textDecoration: 'none',
              background: 'linear-gradient(135deg, #10B981, #3B5BFF)',
              color: '#ffffff', fontWeight: 700, fontSize: '16px',
              boxShadow: '0 12px 40px rgba(16,185,129,0.3)',
            }}>
              Start Your Project <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
