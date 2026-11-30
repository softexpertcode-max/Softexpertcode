'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission (integrate EmailJS here)
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    toast.success('Message sent! We\'ll get back to you within 24 hours.');
    setForm({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const services = [
    'Web Development', 'Software Quality Assurance', 'AI Automation',
    'Digital Marketing', 'Social Media Management', 'Digital Growth', 'Other',
  ];

  return (
    <>
      {/* Hero */}
      <section style={{ padding: '140px 0 80px', background: 'linear-gradient(135deg, #060b18 0%, #0d1a3a 100%)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(59,91,255,0.1) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="pill-badge" style={{ display: 'inline-flex', padding: '6px 16px', borderRadius: '50px', background: 'rgba(59,91,255,0.1)', border: '1px solid rgba(59,91,255,0.3)', marginBottom: '20px' }}>
            <span style={{ color: '#00D4FF', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Get In Touch</span>
          </div>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 900, color: 'white', marginBottom: '20px', letterSpacing: '-2px' }}>
            Let&apos;s <span style={{ background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Talk</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '18px', maxWidth: '520px', margin: '0 auto' }}>
            Have a project in mind? We&apos;d love to hear about it. Send us a message or reach out directly.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section style={{ padding: '80px 0 100px', background: 'var(--background)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'start' }}>
            {/* Contact Info */}
            <div>
              <h2 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '16px', color: 'var(--foreground)' }}>Contact Information</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: '1.7', marginBottom: '32px' }}>
                We&apos;re available 6 days a week. Response time is usually within a few hours.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                {[
                  { icon: Mail, label: 'Email', value: 'info@softexpertcode.com', href: 'mailto:info@softexpertcode.com', color: '#3B5BFF' },
                  { icon: Phone, label: 'Phone 1', value: '+92 315 4863847', href: 'tel:+923154863847', color: '#00D4FF' },
                  { icon: Phone, label: 'Phone 2', value: '+92 311 0105360', href: 'tel:+923110105360', color: '#00D4FF' },
                  { icon: MapPin, label: 'Location', value: 'Pakistan', href: '#', color: '#FFB347' },
                  { icon: Clock, label: 'Working Hours', value: 'Mon-Sat: 9am - 8pm PKT', href: '#', color: '#10B981' },
                ].map(({ icon: Icon, label, value, href, color }) => (
                  <a key={label} href={href} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 20px', borderRadius: '14px', background: 'var(--card-bg)', border: '1px solid var(--border)', textDecoration: 'none', transition: 'all 0.2s ease' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = color; (e.currentTarget as HTMLElement).style.transform = 'translateX(4px)'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.transform = 'translateX(0)'; }}
                  >
                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${color}15`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={20} color={color} />
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '12px', fontWeight: 500, marginBottom: '2px' }}>{label}</div>
                      <div style={{ color: 'var(--foreground)', fontSize: '14px', fontWeight: 600 }}>{value}</div>
                    </div>
                  </a>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/923154863847?text=Hi SoftExpertCode! I'd like to discuss a project."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '18px 24px', borderRadius: '16px',
                  background: 'rgba(37,211,102,0.1)', border: '2px solid rgba(37,211,102,0.3)',
                  textDecoration: 'none', transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(37,211,102,0.15)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(37,211,102,0.1)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
              >
                <MessageCircle size={24} color="#25D366" />
                <div>
                  <div style={{ color: '#25D366', fontWeight: 700, fontSize: '15px' }}>Chat on WhatsApp</div>
                  <div style={{ color: 'rgba(37,211,102,0.7)', fontSize: '13px' }}>Usually replies within minutes</div>
                </div>
                <ArrowRight size={18} color="#25D366" style={{ marginLeft: 'auto' }} />
              </a>
            </div>

            {/* Contact Form */}
            <div style={{ padding: '36px', borderRadius: '24px', background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '8px', color: 'var(--foreground)' }}>Send a Message</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>Fill out the form and we&apos;ll respond within 24 hours.</p>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', color: 'var(--foreground)', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Your Name *</label>
                    <input
                      type="text" required placeholder="John Doe"
                      className="input-field"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', color: 'var(--foreground)', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Email *</label>
                    <input
                      type="email" required placeholder="john@company.com"
                      className="input-field"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', color: 'var(--foreground)', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Phone Number</label>
                  <input
                    type="tel" placeholder="+92 XXX XXXXXXX"
                    className="input-field"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', color: 'var(--foreground)', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Service Needed</label>
                  <select
                    className="input-field"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    style={{ cursor: 'pointer' }}
                  >
                    <option value="">Select a service...</option>
                    {services.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', color: 'var(--foreground)', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Message *</label>
                  <textarea
                    required rows={5} placeholder="Tell us about your project, budget, and timeline..."
                    className="input-field"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    padding: '16px', borderRadius: '50px',
                    background: loading ? 'rgba(59,91,255,0.5)' : 'linear-gradient(135deg, #3B5BFF, #00D4FF)',
                    color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                    fontWeight: 700, fontSize: '16px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {loading ? 'Sending...' : (<><Send size={18} /> Send Message</>)}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
