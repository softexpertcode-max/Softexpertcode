'use client';

import { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, Clock, Tag } from 'lucide-react';
import { Code2, Bot, ShieldCheck, TrendingUp, Share2, Rocket } from 'lucide-react';
import contentData from '@/data/content.json';
import { notFound } from 'next/navigation';

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  Code2, Bot, ShieldCheck, TrendingUp, Share2, Rocket,
};

export default function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const service = contentData.services.find((s) => s.id === id);
  if (!service) return notFound();

  const Icon = iconMap[service.icon] || Code2;
  const serviceIndex = contentData.services.findIndex((s) => s.id === id);
  const nextService = contentData.services[(serviceIndex + 1) % contentData.services.length];
  const prevService = contentData.services[(serviceIndex - 1 + contentData.services.length) % contentData.services.length];

  return (
    <>
      {/* Hero */}
      <section style={{ padding: '140px 0 80px', background: 'linear-gradient(135deg, #060b18 0%, #0d1a3a 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '600px', height: '600px', background: `radial-gradient(circle, ${service.color}10 0%, transparent 70%)`, borderRadius: '50%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <Link href="/services" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '14px', marginBottom: '24px' }}>
            <ArrowLeft size={16} /> Back to Services
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px', flexWrap: 'wrap' }}>
            <div style={{ width: '72px', height: '72px', borderRadius: '20px', background: `${service.color}18`, border: `2px solid ${service.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={34} color={service.color} />
            </div>
            <div>
              <div style={{ display: 'inline-flex', padding: '4px 12px', borderRadius: '50px', background: `${service.color}18`, border: `1px solid ${service.color}30`, marginBottom: '8px' }}>
                <span style={{ color: service.color, fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Service</span>
              </div>
              <h1 style={{ fontSize: 'clamp(28px, 5vw, 56px)', fontWeight: 900, color: 'white', letterSpacing: '-1.5px', lineHeight: 1.1 }}>{service.title}</h1>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>
              <Clock size={16} color={service.color} /> {service.deliveryTime}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>
              <Tag size={16} color={service.color} /> Starting from {service.startingPrice}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: '80px 0 100px', background: 'var(--background)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'start' }}>
            <div>
              <h2 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '16px', color: 'var(--foreground)' }}>About This Service</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '16px', lineHeight: '1.8', marginBottom: '32px' }}>{service.description}</p>

              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px', color: 'var(--foreground)' }}>What&apos;s Included</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px', marginBottom: '32px' }}>
                {service.features.map((feature) => (
                  <div key={feature} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '12px 14px', borderRadius: '12px', background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
                    <Check size={14} color={service.color} style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span style={{ color: 'var(--foreground)', fontSize: '14px', lineHeight: '1.5' }}>{feature}</span>
                  </div>
                ))}
              </div>

              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '14px', color: 'var(--foreground)' }}>Technologies We Use</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {service.technologies.map((tech) => (
                  <span key={tech} style={{ padding: '8px 16px', borderRadius: '50px', fontSize: '13px', fontWeight: 600, background: `${service.color}12`, color: service.color, border: `1px solid ${service.color}25` }}>{tech}</span>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div style={{ padding: '32px', borderRadius: '24px', background: 'var(--card-bg)', border: '1px solid var(--border)', position: 'sticky', top: '100px' }}>
                <div style={{ padding: '20px', borderRadius: '16px', background: `${service.color}10`, border: `1px solid ${service.color}20`, marginBottom: '24px' }}>
                  <div style={{ fontSize: '28px', fontWeight: 900, color: service.color, marginBottom: '4px' }}>{service.startingPrice}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Starting price • {service.deliveryTime}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <Link href="/contact" style={{ padding: '14px 24px', borderRadius: '50px', background: `linear-gradient(135deg, ${service.color}, #00D4FF)`, color: 'white', textDecoration: 'none', fontWeight: 700, fontSize: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: `0 8px 30px ${service.color}40` }}>
                    Get a Free Quote <ArrowRight size={16} />
                  </Link>
                  <a href="https://wa.me/923154863847" target="_blank" rel="noopener noreferrer" style={{ padding: '14px 24px', borderRadius: '50px', background: 'rgba(37,211,102,0.1)', border: '2px solid rgba(37,211,102,0.3)', color: '#25D366', textDecoration: 'none', fontWeight: 600, fontSize: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Navigate Services */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '64px', paddingTop: '48px', borderTop: '1px solid var(--border)' }}>
            <Link href={`/services/${prevService.id}`} style={{ padding: '20px', borderRadius: '16px', background: 'var(--card-bg)', border: '1px solid var(--border)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <ArrowLeft size={18} color="#3B5BFF" />
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '12px', marginBottom: '2px' }}>Previous</div>
                <div style={{ color: 'var(--foreground)', fontWeight: 600, fontSize: '14px' }}>{prevService.title}</div>
              </div>
            </Link>
            <Link href={`/services/${nextService.id}`} style={{ padding: '20px', borderRadius: '16px', background: 'var(--card-bg)', border: '1px solid var(--border)', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '12px', textAlign: 'right' }}>
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '12px', marginBottom: '2px' }}>Next</div>
                <div style={{ color: 'var(--foreground)', fontWeight: 600, fontSize: '14px' }}>{nextService.title}</div>
              </div>
              <ArrowRight size={18} color="#3B5BFF" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
