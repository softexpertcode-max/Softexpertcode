'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Code2, Bot, ShieldCheck, TrendingUp, Share2, Rocket, ArrowRight, X, Check } from 'lucide-react';
import contentData from '@/data/content.json';

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  Code2, Bot, ShieldCheck, TrendingUp, Share2, Rocket,
};

export default function ServicesPage() {
  const { services } = contentData;
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <>
      {/* Hero */}
      <section style={{ padding: '140px 0 80px', background: 'linear-gradient(135deg, #060b18 0%, #0d1a3a 100%)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(59,91,255,0.08) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', padding: '6px 16px', borderRadius: '50px', background: 'rgba(59,91,255,0.1)', border: '1px solid rgba(59,91,255,0.3)', marginBottom: '20px' }}>
            <span style={{ color: '#00D4FF', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>What We Offer</span>
          </div>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 900, color: 'white', marginBottom: '20px', letterSpacing: '-2px' }}>
            Our <span style={{ background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Services</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '18px', maxWidth: '560px', margin: '0 auto' }}>
            Click on any service to explore details, features, pricing, and technologies.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section style={{ padding: '80px 0 100px', background: 'var(--background)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Code2;
              return (
                <div
                  key={service.id}
                  className="card-hover"
                  onClick={() => setSelectedService(service)}
                  style={{
                    padding: '36px',
                    borderRadius: '24px',
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border)',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, ${service.color}, transparent)` }} />
                  
                  {/* Background glow */}
                  <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '120px', height: '120px', background: `radial-gradient(circle, ${service.color}10 0%, transparent 70%)`, borderRadius: '50%', pointerEvents: 'none' }} />

                  <div style={{
                    width: '64px', height: '64px', borderRadius: '18px',
                    background: `${service.color}15`, border: `1px solid ${service.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px',
                  }}>
                    <Icon size={30} color={service.color} />
                  </div>

                  <h3 style={{ fontSize: '21px', fontWeight: 800, marginBottom: '12px', color: 'var(--foreground)' }}>{service.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.7', marginBottom: '24px' }}>{service.shortDesc}</p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
                    {service.technologies.slice(0, 5).map((tech) => (
                      <span key={tech} style={{ padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: `${service.color}12`, color: service.color, border: `1px solid ${service.color}25` }}>{tech}</span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                    <div>
                      <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Starting from</span>
                      <div style={{ color: service.color, fontWeight: 800, fontSize: '17px' }}>{service.startingPrice}</div>
                    </div>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: '6px',
                      padding: '10px 20px', borderRadius: '50px',
                      background: `${service.color}15`, color: service.color,
                      fontSize: '13px', fontWeight: 700,
                    }}>
                      View Details <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedService && (
        <div
          onClick={() => setSelectedService(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 2000,
            background: 'rgba(0,0,0,0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '20px',
            animation: 'fadeIn 0.2s ease',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#111827',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '28px',
              padding: '0',
              maxWidth: '680px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              animation: 'slideIn 0.3s ease',
              position: 'relative',
            }}
          >
            {/* Modal Header */}
            <div style={{
              padding: '32px 32px 24px',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              position: 'sticky', top: 0,
              background: '#111827',
              borderRadius: '28px 28px 0 0',
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: `${selectedService.color}18`, border: `1px solid ${selectedService.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {(() => { const Icon = iconMap[selectedService.icon] || Code2; return <Icon size={26} color={selectedService.color} />; })()}
                  </div>
                  <div>
                    <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'white', marginBottom: '4px' }}>{selectedService.title}</h2>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
                      <span>⏱ {selectedService.deliveryTime}</span>
                      <span>💰 From {selectedService.startingPrice}</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => setSelectedService(null)} style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', flexShrink: 0 }}>
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '28px 32px 32px' }}>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', lineHeight: '1.8', marginBottom: '28px' }}>
                {selectedService.description}
              </p>

              <h3 style={{ color: 'white', fontWeight: 700, fontSize: '16px', marginBottom: '16px' }}>What&apos;s Included</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', marginBottom: '28px' }}>
                {selectedService.features.map((feature) => (
                  <div key={feature} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '12px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <Check size={14} color={selectedService.color} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px', lineHeight: '1.5' }}>{feature}</span>
                  </div>
                ))}
              </div>

              <h3 style={{ color: 'white', fontWeight: 700, fontSize: '16px', marginBottom: '12px' }}>Technologies</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
                {selectedService.technologies.map((tech) => (
                  <span key={tech} style={{ padding: '6px 14px', borderRadius: '50px', fontSize: '13px', fontWeight: 600, background: `${selectedService.color}15`, color: selectedService.color, border: `1px solid ${selectedService.color}30` }}>{tech}</span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link href="/contact" onClick={() => setSelectedService(null)} style={{
                  flex: '1', minWidth: '160px', textAlign: 'center',
                  padding: '14px 24px', borderRadius: '50px',
                  background: `linear-gradient(135deg, ${selectedService.color}, #00D4FF)`,
                  color: 'white', textDecoration: 'none', fontWeight: 700, fontSize: '15px',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                }}>
                  Get a Quote <ArrowRight size={16} />
                </Link>
                <a href="https://wa.me/923154863847" target="_blank" rel="noopener noreferrer" style={{
                  flex: '1', minWidth: '160px', textAlign: 'center',
                  padding: '14px 24px', borderRadius: '50px',
                  background: 'rgba(37,211,102,0.1)', border: '2px solid rgba(37,211,102,0.3)',
                  color: '#25D366', textDecoration: 'none', fontWeight: 600, fontSize: '15px',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                }}>
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>

          <style>{`
            @keyframes fadeIn { from{opacity:0} to{opacity:1} }
            @keyframes slideIn { from{opacity:0;transform:translateY(20px) scale(0.95)} to{opacity:1;transform:translateY(0) scale(1)} }
          `}</style>
        </div>
      )}
    </>
  );
}
