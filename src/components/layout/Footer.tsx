'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, Facebook, Instagram, Linkedin, Github, ArrowRight, Check } from 'lucide-react';

const quickLinks = [
  { label: 'Web Development', href: '/services/web-development' },
  { label: 'Mobile App Development', href: '/services/mobile-app' },
  { label: 'Custom Software', href: '/services/custom-software' },
  { label: 'AI & Automation', href: '/services/ai-automation' },
  { label: 'UI/UX Design', href: '/services/ui-ux-design' },
  { label: 'Digital Marketing', href: '/services/digital-marketing' },
  { label: 'QA & Software Testing', href: '/services/qa-testing' },
];

const companyLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Our Process', href: '/process' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Hire An Expert', href: '/#flexible-talent' },
];

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(newsletterEmail.trim())) return;
    try {
      await fetch('https://formsubmit.co/ajax/softexpertcode@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: 'New Newsletter Subscriber — SoftExpertCode',
          _captcha: 'false',
          Email: newsletterEmail.trim(),
        }),
      });
    } catch {
      // ignore network error and show confirmation
    }
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer style={{ background: '#060b18', borderTop: '1px solid rgba(77, 217, 229, 0.14)' }}>
      {/* ── TOP CTA STRIP ── */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0b1633 0%, #091228 100%)',
          padding: '54px 0',
          borderBottom: '1px solid rgba(77, 217, 229, 0.14)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(24px, 3vw, 34px)',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.25,
              maxWidth: '580px',
            }}
          >
            Your Solutions Are One Call Away,
            <br />
            Let&apos;s Reach Out Today!
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/contact" className="footer-cta-btn">
              Contact Us
            </Link>
            <a
              href="https://wa.me/923110105360?text=Hi%20SoftExpertCode!%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="footer-cta-btn footer-cta-outline"
            >
              Talk Now
            </a>
          </div>
        </div>
      </div>

      {/* ── MAIN FOOTER ── */}
      <div className="container" style={{ padding: '60px 24px 44px' }}>
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <div>
            <Link
              href="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                textDecoration: 'none',
                marginBottom: '16px',
              }}
            >
              <div style={{
                width: '42px', height: '42px', borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.92)',
                border: '1px solid rgba(255, 255, 255, 0.98)',
                boxShadow: '0 2px 12px rgba(255, 255, 255, 0.16)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                overflow: 'hidden', flexShrink: 0,
              }}>
                <Image src="/logo.png" alt="SoftExpertCode" width={30} height={30} style={{ objectFit: 'contain' }} />
              </div>
              <span style={{ fontWeight: 800, fontSize: '18px', letterSpacing: '-0.3px' }}>
                <span style={{ color: '#4361EE' }}>Soft</span>
                <span style={{ color: '#FFB347' }}>Expert</span>
                <span style={{ color: '#4DD9E5' }}>Code</span>
              </span>
            </Link>
            <p
              style={{
                color: 'rgba(255,255,255,0.65)',
                fontSize: '13.5px',
                lineHeight: 1.7,
                marginBottom: '22px',
                maxWidth: '280px',
              }}
            >
              Step into the future of ingenious solutions, where infinite solutions meet your
              challenges &amp; drive impactful success.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              {[
                { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com' },
                { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com' },
                { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com' },
                { icon: Github, label: 'GitHub', href: 'https://github.com' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="footer-social-btn"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-link-list">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="footer-col-title">Company</h4>
            <ul className="footer-link-list">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h4 className="footer-col-title">Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' }}>
              <a
                href="mailto:softexpertcode@gmail.com"
                className="footer-contact-item"
              >
                <Mail size={15} color="#4DD9E5" />
                <span>softexpertcode@gmail.com</span>
              </a>
              <a
                href="tel:+923110105360"
                className="footer-contact-item"
              >
                <Phone size={15} color="#4DD9E5" />
                <span>+923110105360</span>
              </a>
            </div>

            {subscribed ? (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '13px',
                  color: '#4DD9E5',
                  fontWeight: 600,
                }}
              >
                <Check size={16} /> Subscribed! Thank you.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="footer-newsletter-form">
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="footer-newsletter-input"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="footer-newsletter-btn"
                >
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ── BOTTOM COPYRIGHT ── */}
      <div
        style={{
          borderTop: '1px solid rgba(77, 217, 229, 0.25)',
          padding: '20px 24px',
          textAlign: 'center',
        }}
      >
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)' }}>
          © {new Date().getFullYear()} SoftExpertCode. All Rights Reserved
        </p>
      </div>

      <style>{`
        .footer-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 28px;
          border-radius: 6px;
          background: linear-gradient(135deg, #4361EE 0%, #4DD9E5 100%);
          color: #ffffff;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 8px 22px rgba(67, 97, 238, 0.35);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .footer-cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(77, 217, 229, 0.42);
        }
        .footer-cta-outline {
          background: rgba(67, 97, 238, 0.16);
          border: 1px solid rgba(77, 217, 229, 0.45);
          box-shadow: none;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1.1fr;
          gap: 40px;
        }
        .footer-col-title {
          color: #4DD9E5;
          font-weight: 700;
          font-size: 14px;
          margin-bottom: 16px;
        }
        .footer-link-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 0;
          margin: 0;
        }
        .footer-link {
          color: rgba(255, 255, 255, 0.72);
          text-decoration: none;
          font-size: 13.5px;
          transition: color 0.2s ease;
        }
        .footer-link:hover {
          color: #4DD9E5;
        }
        .footer-social-btn {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid rgba(77, 217, 229, 0.45);
          background: rgba(67, 97, 238, 0.14);
          color: #4DD9E5;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: background-color 0.25s ease, color 0.25s ease, transform 0.25s ease;
        }
        .footer-social-btn:hover {
          background: linear-gradient(135deg, #4361EE, #4DD9E5);
          color: #ffffff;
          transform: translateY(-2px);
        }
        .footer-contact-item {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: rgba(255, 255, 255, 0.78);
          font-size: 13.5px;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .footer-contact-item:hover {
          color: #4DD9E5;
        }
        .footer-newsletter-form {
          display: flex;
          align-items: stretch;
          max-width: 260px;
        }
        .footer-newsletter-input {
          flex: 1;
          min-width: 0;
          padding: 10px 12px;
          border: 1px solid rgba(77, 217, 229, 0.35);
          border-right: none;
          border-radius: 6px 0 0 6px;
          background: rgba(255, 255, 255, 0.04);
          color: #ffffff;
          font-size: 13px;
          outline: none;
        }
        .footer-newsletter-input:focus {
          border-color: #4DD9E5;
        }
        .footer-newsletter-btn {
          width: 42px;
          border: none;
          border-radius: 0 6px 6px 0;
          background: linear-gradient(135deg, #4361EE, #4DD9E5);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: opacity 0.2s ease;
        }
        .footer-newsletter-btn:hover {
          opacity: 0.9;
        }
        @media (max-width: 960px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 560px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
}
