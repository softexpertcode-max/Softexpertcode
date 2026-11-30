'use client';

import { Search, Palette, Code2, ShieldCheck, Rocket, HeartHandshake, ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import contentData from '@/data/content.json';


const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  Search, Palette, Code2, ShieldCheck, Rocket, HeartHandshake,
};

const colors = ['#3B5BFF', '#00D4FF', '#FFB347', '#7C3AED', '#10B981', '#EC4899'];

export default function ProcessPage() {
  const { process: steps } = contentData;

  return (
    <>
      {/* Hero */}
      <section style={{ padding: '140px 0 80px', background: 'linear-gradient(135deg, #060b18 0%, #0d1a3a 100%)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(59,91,255,0.08) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="pill-badge" style={{ display: 'inline-flex', padding: '6px 16px', borderRadius: '50px', background: 'rgba(59,91,255,0.1)', border: '1px solid rgba(59,91,255,0.3)', marginBottom: '20px' }}>
            <span style={{ color: '#00D4FF', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>How We Work</span>
          </div>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 900, color: 'white', marginBottom: '20px', letterSpacing: '-2px' }}>
            Our <span style={{ background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Process</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '18px', maxWidth: '560px', margin: '0 auto' }}>
            A proven, transparent workflow that delivers exceptional results every single time.
          </p>
        </div>
      </section>

      {/* Process Timeline */}
      <section style={{ padding: '100px 0', background: 'var(--background)' }}>
        <div className="container">
          <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto' }}>
            {/* Center line */}
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '2px', background: 'linear-gradient(to bottom, #3B5BFF, #00D4FF, #FFB347)', transform: 'translateX(-50%)', opacity: 0.3 }} className="timeline-line" />

            {steps.map((step, i) => {
              const Icon = iconMap[step.icon] || Code2;
              const color = colors[i];
              const isLeft = i % 2 === 0;

              return (
                <div
                  key={step.step}
                  style={{
                    display: 'flex',
                    justifyContent: isLeft ? 'flex-start' : 'flex-end',
                    marginBottom: '48px',
                    position: 'relative',
                  }}
                >
                  {/* Center dot */}
                  <div style={{
                    position: 'absolute', left: '50%', top: '32px',
                    transform: 'translateX(-50%)',
                    width: '48px', height: '48px', borderRadius: '50%',
                    background: `linear-gradient(135deg, ${color}, ${color}80)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 800, fontSize: '14px',
                    border: '4px solid var(--background)',
                    zIndex: 2,
                    boxShadow: `0 0 20px ${color}40`,
                  }} className="timeline-dot">
                    {step.step}
                  </div>

                  <div style={{ width: '45%' }} className="timeline-card-wrapper">
                    <div className="card-hover" style={{
                      padding: '28px',
                      borderRadius: '20px',
                      background: 'var(--card-bg)',
                      border: '1px solid var(--border)',
                      position: 'relative',
                      overflow: 'hidden',
                    }}>
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, ${color}, transparent)` }} />
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: `${color}15`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Icon size={20} color={color} />
                        </div>
                        <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--foreground)' }}>{step.title}</h3>
                      </div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.7' }}>{step.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .timeline-line { display: none; }
            .timeline-dot { display: none; }
            .timeline-card-wrapper { width: 100% !important; }
          }
        `}</style>
      </section>

      {/* Why Choose Us */}
      <section style={{ padding: '80px 0 100px', background: '#050a14' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, color: 'white', marginBottom: '16px' }}>
              Why <span style={{ background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Choose Us?</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '48px' }}>
            {[
              { text: 'On-time delivery, always', color: '#3B5BFF' },
              { text: 'Transparent pricing, no hidden fees', color: '#00D4FF' },
              { text: 'Dedicated project manager', color: '#FFB347' },
              { text: 'Post-launch support & maintenance', color: '#7C3AED' },
              { text: 'Agile & iterative development', color: '#10B981' },
              { text: 'Free consultation & project estimation', color: '#EC4899' },
            ].map(({ text, color }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 20px', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <Check size={18} color={color} style={{ flexShrink: 0 }} />
                <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', fontWeight: 500 }}>{text}</span>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <Link href="/contact" style={{
              padding: '16px 40px', borderRadius: '50px',
              background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)',
              color: 'white', textDecoration: 'none', fontWeight: 700, fontSize: '16px',
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              boxShadow: '0 8px 30px rgba(59,91,255,0.4)',
            }}>
              Start Your Project <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
