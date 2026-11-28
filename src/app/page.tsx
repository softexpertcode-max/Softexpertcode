'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Code2, Bot, ShieldCheck, TrendingUp, Share2, Rocket, Star, Users, Briefcase, ChevronDown } from 'lucide-react';
import contentData from '@/data/content.json';

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string; style?: React.CSSProperties }>> = {
  Code2, Bot, ShieldCheck, TrendingUp, Share2, Rocket,
};

const stats = [
  { label: 'Projects Delivered', value: '100+', icon: Briefcase },
  { label: 'Happy Clients', value: '50+', icon: Users },
  { label: 'Team Experts', value: '15+', icon: Star },
  { label: 'Years Experience', value: '3+', icon: Rocket },
];

export default function HomePage() {
  const { services, testimonials } = contentData;

  return (
    <>
      {/* HERO SECTION */}
      <section style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #060b18 0%, #0d1a3a 50%, #0a0f1e 100%)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '100px',
      }}>
        {/* Grid pattern */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.4,
          backgroundImage: 'linear-gradient(rgba(59,91,255,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(59,91,255,0.08) 1px,transparent 1px)',
          backgroundSize: '50px 50px',
        }} />

        {/* Glow orbs */}
        <div style={{ position: 'absolute', top: '20%', left: '10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(59,91,255,0.15) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '20%', right: '10%', width: '350px', height: '350px', background: 'radial-gradient(circle, rgba(0,212,255,0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(59,91,255,0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          {/* Badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 20px', borderRadius: '50px', background: 'rgba(59,91,255,0.1)', border: '1px solid rgba(59,91,255,0.3)', marginBottom: '28px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00D4FF', animation: 'pulse 2s infinite' }} />
            <span style={{ color: '#00D4FF', fontSize: '13px', fontWeight: 600, letterSpacing: '0.5px' }}>Pakistan&apos;s Premier Software House</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(40px, 7vw, 80px)',
            fontWeight: 900,
            color: 'white',
            lineHeight: '1.1',
            marginBottom: '24px',
            letterSpacing: '-2px',
          }}>
            Building Tomorrow&apos;s<br />
            <span style={{
              background: 'linear-gradient(135deg, #3B5BFF 0%, #00D4FF 50%, #FFB347 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Digital Solutions</span>
            <br />Today
          </h1>

          <p style={{ fontSize: 'clamp(16px, 2vw, 20px)', color: 'rgba(255,255,255,0.65)', maxWidth: '620px', margin: '0 auto 40px', lineHeight: '1.7' }}>
            We craft cutting-edge web applications, AI-powered systems, and digital marketing strategies that drive real business growth.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" style={{
              padding: '16px 36px',
              borderRadius: '50px',
              background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)',
              color: 'white',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '16px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 30px rgba(59,91,255,0.4)',
            }}>
              Start Your Project <ArrowRight size={18} />
            </Link>
            <Link href="/services" style={{
              padding: '16px 36px',
              borderRadius: '50px',
              background: 'transparent',
              color: 'white',
              border: '2px solid rgba(255,255,255,0.2)',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '16px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.3s ease',
            }}>
              View Services
            </Link>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '24px', maxWidth: '700px', margin: '64px auto 0' }}>
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} style={{ textAlign: 'center', padding: '20px', borderRadius: '16px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <Icon size={20} color="#3B5BFF" style={{ marginBottom: '8px' }} />
                <div style={{ fontSize: '28px', fontWeight: 800, color: 'white', marginBottom: '4px' }}>{value}</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Scroll indicator */}
          <div style={{ marginTop: '48px', display: 'flex', justifyContent: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.3)', fontSize: '12px', animation: 'float 2s ease-in-out infinite' }}>
              <span>Scroll to explore</span>
              <ChevronDown size={18} />
            </div>
          </div>
        </div>

        <style>{`
          @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
          @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        `}</style>
      </section>

      {/* SERVICES SECTION */}
      <section style={{ padding: '100px 0', background: 'var(--background, #f8faff)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', borderRadius: '50px', background: 'rgba(59,91,255,0.08)', border: '1px solid rgba(59,91,255,0.15)', marginBottom: '16px' }}>
              <span style={{ color: '#3B5BFF', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>What We Do</span>
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, marginBottom: '16px', color: 'var(--foreground)' }}>
              Our <span style={{ background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Services</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '17px', maxWidth: '540px', margin: '0 auto' }}>
              End-to-end digital solutions crafted by experts to accelerate your business growth.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Code2;
              return (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  style={{ textDecoration: 'none' }}
                >
                  <div
                    className="card-hover"
                    style={{
                      padding: '32px',
                      borderRadius: '20px',
                      background: 'var(--card-bg, #ffffff)',
                      border: '1px solid var(--border, #e2e8f0)',
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden',
                      height: '100%',
                    }}
                  >
                    {/* Top accent line */}
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, ${service.color}, transparent)` }} />

                    <div style={{
                      width: '56px', height: '56px', borderRadius: '16px',
                      background: `${service.color}18`,
                      border: `1px solid ${service.color}30`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginBottom: '20px',
                    }}>
                      <Icon size={26} color={service.color} />
                    </div>

                    <h3 style={{ fontSize: '19px', fontWeight: 700, marginBottom: '10px', color: 'var(--foreground)' }}>{service.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.7', marginBottom: '20px' }}>{service.shortDesc}</p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                      {service.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} style={{
                          padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600,
                          background: `${service.color}12`, color: service.color, border: `1px solid ${service.color}25`,
                        }}>{tech}</span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ color: service.color, fontWeight: 700, fontSize: '14px' }}>From {service.startingPrice}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: service.color, fontSize: '14px', fontWeight: 600 }}>
                        Learn more <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link href="/services" style={{
              padding: '14px 36px', borderRadius: '50px',
              background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)',
              color: 'white', textDecoration: 'none', fontWeight: 600, fontSize: '15px',
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              boxShadow: '0 8px 30px rgba(59,91,255,0.3)',
            }}>
              Explore All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: '100px 0', background: '#050a14' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', borderRadius: '50px', background: 'rgba(255,179,71,0.1)', border: '1px solid rgba(255,179,71,0.2)', marginBottom: '16px' }}>
              <Star size={14} color="#FFB347" fill="#FFB347" />
              <span style={{ color: '#FFB347', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Client Reviews</span>
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, color: 'white' }}>
              What Our <span style={{ background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Clients Say</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{
                padding: '32px',
                borderRadius: '20px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                position: 'relative',
              }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} color="#FFB347" fill="#FFB347" />
                  ))}
                </div>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '15px', lineHeight: '1.7', marginBottom: '24px', fontStyle: 'italic' }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 700, fontSize: '14px',
                  }}>{t.avatar}</div>
                  <div>
                    <div style={{ color: 'white', fontWeight: 600, fontSize: '14px' }}>{t.name}</div>
                    <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>{t.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section style={{
        padding: '100px 0',
        background: 'linear-gradient(135deg, #1a2340 0%, #0d1a3a 100%)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(59,91,255,0.1) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 60px)', fontWeight: 900, color: 'white', marginBottom: '20px', letterSpacing: '-1px' }}>
            Let&apos;s Build Something<br />
            <span style={{ background: 'linear-gradient(135deg, #3B5BFF 0%, #00D4FF 50%, #FFB347 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Extraordinary</span> Together
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '18px', maxWidth: '500px', margin: '0 auto 40px' }}>
            Ready to transform your digital presence? Let&apos;s start with a free consultation.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" style={{
              padding: '16px 40px', borderRadius: '50px',
              background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)',
              color: 'white', textDecoration: 'none', fontWeight: 700, fontSize: '16px',
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              boxShadow: '0 8px 30px rgba(59,91,255,0.5)',
            }}>
              Get Free Consultation <ArrowRight size={18} />
            </Link>
            <a href="https://wa.me/923154863847?text=Hi! I want to discuss a project." target="_blank" rel="noopener noreferrer" style={{
              padding: '16px 40px', borderRadius: '50px',
              background: 'rgba(37,211,102,0.15)', border: '2px solid rgba(37,211,102,0.3)',
              color: '#25D366', textDecoration: 'none', fontWeight: 600, fontSize: '16px',
              display: 'inline-flex', alignItems: 'center', gap: '8px',
            }}>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
