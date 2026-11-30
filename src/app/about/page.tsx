'use client';

import { Users, Target, Award, Heart, Zap, Globe } from 'lucide-react';
import contentData from '@/data/content.json';

const values = [
  { icon: Target, title: 'Excellence', desc: 'We deliver nothing short of the best. Quality is embedded in every line of code we write.', color: '#3B5BFF' },
  { icon: Zap, title: 'Innovation', desc: 'We stay ahead of the curve, adopting the latest technologies to future-proof your business.', color: '#00D4FF' },
  { icon: Heart, title: 'Client-First', desc: 'Your success is our success. We build long-term partnerships, not just one-time projects.', color: '#FFB347' },
  { icon: Globe, title: 'Global Standards', desc: 'We follow international best practices delivering world-class solutions from Pakistan.', color: '#7C3AED' },
  { icon: Award, title: 'Transparency', desc: 'Clear communication, honest timelines, and no hidden surprises — ever.', color: '#10B981' },
  { icon: Users, title: 'Collaboration', desc: 'We work as an extension of your team, deeply investing in your project goals.', color: '#EC4899' },
];

export default function AboutPage() {
  const { company, team } = contentData;
  
  return (
    <>
      {/* Hero */}
      <section style={{ padding: '140px 0 80px', background: 'linear-gradient(135deg, #060b18 0%, #0d1a3a 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '30%', right: '10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(59,91,255,0.1) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div className="pill-badge" style={{ display: 'inline-flex', padding: '6px 16px', borderRadius: '50px', background: 'rgba(59,91,255,0.1)', border: '1px solid rgba(59,91,255,0.3)', marginBottom: '20px' }}>
            <span style={{ color: '#00D4FF', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Our Story</span>
          </div>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 900, color: 'white', marginBottom: '20px', letterSpacing: '-2px', lineHeight: 1.1 }}>
            We Are{' '}
            <span style={{ background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>SoftExpertCode</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '18px', maxWidth: '620px', margin: '0 auto', lineHeight: '1.7' }}>
            {company.description}
          </p>
        </div>
      </section>

      {/* Stats Banner */}
      <section style={{ background: '#111827', padding: '48px 0', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '32px', textAlign: 'center' }}>
            {[
              { label: 'Founded', value: company.founded },
              { label: 'Projects', value: company.projects },
              { label: 'Happy Clients', value: company.clients },
              { label: 'Team Size', value: company.teamSize },
            ].map(({ label, value }) => (
              <div key={label}>
                <div style={{ fontSize: '42px', fontWeight: 900, background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: '8px' }}>{value}</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section style={{ padding: '100px 0', background: 'var(--background)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>
            <div>
              <div className="pill-badge" style={{ display: 'inline-flex', padding: '6px 16px', borderRadius: '50px', background: 'rgba(59,91,255,0.08)', border: '1px solid rgba(59,91,255,0.15)', marginBottom: '16px' }}>
                <span style={{ color: '#3B5BFF', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Our Mission</span>
              </div>
              <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, marginBottom: '20px', lineHeight: 1.2, color: 'var(--foreground)' }}>
                Empowering Businesses Through<br />
                <span style={{ background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Digital Innovation</span>
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '16px', lineHeight: '1.8', marginBottom: '16px' }}>
                Founded in {company.founded}, SoftExpertCode was born out of a passion to bring world-class software solutions to businesses of all sizes. We believe that great technology should be accessible to everyone.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '16px', lineHeight: '1.8' }}>
                Our team of skilled developers, designers, and digital strategists work collaboratively to deliver solutions that not only meet but exceed your expectations.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {[
                { icon: '🚀', title: 'Fast Delivery', desc: 'We deliver projects on time, every time.' },
                { icon: '💎', title: 'Premium Quality', desc: 'Industry-leading standards in everything we build.' },
                { icon: '🔒', title: 'Secure & Reliable', desc: 'Security-first approach in all our solutions.' },
                { icon: '📈', title: 'Results-Driven', desc: 'We measure success by your business growth.' },
              ].map((item, i) => (
                <div key={i} style={{ padding: '24px', borderRadius: '16px', background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '28px', marginBottom: '10px' }}>{item.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '6px', color: 'var(--foreground)' }}>{item.title}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '13px', lineHeight: '1.6' }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: '100px 0', background: '#050a14' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <div className="pill-badge" style={{ display: 'inline-flex', padding: '6px 16px', borderRadius: '50px', background: 'rgba(255,179,71,0.1)', border: '1px solid rgba(255,179,71,0.2)', marginBottom: '16px' }}>
              <span style={{ color: '#FFB347', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Our Core Values</span>
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, color: 'white' }}>
              What <span style={{ background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Drives Us</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {values.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card-hover" style={{ padding: '28px', borderRadius: '20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '14px', background: `${color}18`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <Icon size={24} color={color} />
                </div>
                <h3 style={{ fontSize: '17px', fontWeight: 700, color: 'white', marginBottom: '10px' }}>{title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '14px', lineHeight: '1.7' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '100px 0', background: 'var(--background)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <div className="pill-badge" style={{ display: 'inline-flex', padding: '6px 16px', borderRadius: '50px', background: 'rgba(59,91,255,0.08)', border: '1px solid rgba(59,91,255,0.15)', marginBottom: '16px' }}>
              <span style={{ color: '#3B5BFF', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Our People</span>
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, color: 'var(--foreground)' }}>
              Meet The <span style={{ background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Team</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', maxWidth: '900px', margin: '0 auto' }}>
            {team.map((member, i) => (
              <div key={i} className="card-hover" style={{ padding: '32px', borderRadius: '20px', background: 'var(--card-bg)', border: '1px solid var(--border)', textAlign: 'center' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: 800, color: 'white' }}>
                  {member.name[0]}
                </div>
                <h3 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '4px', color: 'var(--foreground)' }}>{member.name}</h3>
                <p style={{ color: '#3B5BFF', fontWeight: 600, fontSize: '13px', marginBottom: '12px' }}>{member.role}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px', lineHeight: '1.6' }}>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
