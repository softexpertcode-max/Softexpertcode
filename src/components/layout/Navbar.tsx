'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { ChevronDown, X, Menu, Code2, Info, Cog, GitBranch, Mail } from 'lucide-react';

const navLinks = [
  { label: 'Home',       href: '/',        emoji: '🏠' },
  { label: 'About Us',   href: '/about',   emoji: '👥' },
  {
    label: 'Services',   href: '/services', emoji: '⚙️',
    submenu: [
      { label: 'Web Development',        href: '/services/web-development' },
      { label: 'SQA Testing',            href: '/services/sqa' },
      { label: 'AI Automation',          href: '/services/ai-automation' },
      { label: 'Digital Marketing',      href: '/services/digital-marketing' },
      { label: 'Social Media',           href: '/services/social-media' },
      { label: 'Digital Growth',         href: '/services/digital-growth' },
    ],
  },
  { label: 'Our Process', href: '/process', emoji: '🔄' },
  { label: 'Contact',     href: '/contact', emoji: '✉️' },
];

export function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu]   = useState<string | null>(null);
  const [isScrolled, setIsScrolled]     = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setOpenSubmenu(null);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
      background: '#ffffff',
      borderBottom: '1px solid #e5e9f0',
      boxShadow: isScrolled ? '0 2px 20px rgba(0,0,0,0.08)' : '0 1px 4px rgba(0,0,0,0.05)',
      transition: 'box-shadow 0.3s ease',
    }}>
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        padding: '0 24px', height: '68px',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: '16px',
      }}>

        {/* ── LOGO ── */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', flexShrink: 0 }}>
          <div style={{
            width: '44px', height: '44px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #1a3bff 0%, #0ea5e9 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
            boxShadow: '0 4px 12px rgba(59,91,255,0.3)',
          }}>
            <Image src="/logo.png" alt="SoftExpertCode" width={32} height={32} style={{ objectFit: 'contain' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
            <span style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.3px' }}>
              SoftExpertCode
            </span>
            <span style={{ fontSize: '10px', color: '#3b5bfc', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              Software Solutions
            </span>
          </div>
        </Link>

        {/* ── DESKTOP NAV ── */}
        <div className="sec-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2px', flex: 1, justifyContent: 'center' }}>
          {navLinks.map((link) => (
            <div key={link.href} style={{ position: 'relative' }}>
              {link.submenu ? (
                <div
                  onMouseEnter={() => setOpenSubmenu(link.label)}
                  onMouseLeave={() => setOpenSubmenu(null)}
                >
                  <button style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: '7px 14px', borderRadius: '50px',
                    background: isActive(link.href) ? '#eef1ff' : 'transparent',
                    border: 'none', cursor: 'pointer',
                    color: isActive(link.href) ? '#3b5bfc' : '#374151',
                    fontWeight: isActive(link.href) ? 700 : 500,
                    fontSize: '14px', transition: 'all 0.2s ease',
                    fontFamily: 'inherit',
                  }}>
                    <span>{link.emoji}</span>
                    {link.label}
                    <ChevronDown size={13} style={{ transition: 'transform 0.2s', transform: openSubmenu === link.label ? 'rotate(180deg)' : 'rotate(0)' }} />
                  </button>

                  {openSubmenu === link.label && (
                    <div style={{
                      position: 'absolute', top: '100%', left: '50%',
                      transform: 'translateX(-50%)', marginTop: '8px',
                      background: '#ffffff',
                      border: '1px solid #e5e9f0',
                      borderRadius: '16px', padding: '8px',
                      minWidth: '220px',
                      boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
                      zIndex: 100, animation: 'navFade 0.15s ease',
                    }}>
                      {link.submenu.map((sub) => (
                        <Link key={sub.href} href={sub.href} style={{
                          display: 'block', padding: '10px 14px',
                          color: isActive(sub.href) ? '#3b5bfc' : '#374151',
                          textDecoration: 'none', borderRadius: '10px',
                          fontSize: '14px', fontWeight: isActive(sub.href) ? 600 : 400,
                          background: isActive(sub.href) ? '#eef1ff' : 'transparent',
                          transition: 'all 0.15s ease',
                        }}
                          onMouseEnter={e => { if (!isActive(sub.href)) { (e.currentTarget as HTMLElement).style.background = '#f8faff'; } }}
                          onMouseLeave={e => { if (!isActive(sub.href)) { (e.currentTarget as HTMLElement).style.background = 'transparent'; } }}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link href={link.href} style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '7px 14px', borderRadius: '50px', textDecoration: 'none',
                  background: isActive(link.href) ? '#eef1ff' : 'transparent',
                  color: isActive(link.href) ? '#3b5bfc' : '#374151',
                  fontWeight: isActive(link.href) ? 700 : 500,
                  fontSize: '14px', transition: 'all 0.2s ease',
                }}
                  onMouseEnter={e => { if (!isActive(link.href)) { (e.currentTarget as HTMLElement).style.background = '#f5f6fa'; } }}
                  onMouseLeave={e => { if (!isActive(link.href)) { (e.currentTarget as HTMLElement).style.background = 'transparent'; } }}
                >
                  <span>{link.emoji}</span>
                  {link.label}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* ── RIGHT BUTTONS ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="sec-hamburger"
            style={{
              display: 'none', width: '40px', height: '40px',
              borderRadius: '10px', background: '#f3f4f6',
              border: '1px solid #e5e7eb', cursor: 'pointer',
              alignItems: 'center', justifyContent: 'center', color: '#374151',
            }}
          >
            {isMobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* ── MOBILE MENU ── */}
      {isMobileOpen && (
        <div style={{
          background: '#ffffff', borderTop: '1px solid #e5e9f0',
          padding: '12px 16px 20px', animation: 'navFade 0.2s ease',
        }}>
          {navLinks.map((link) => (
            <div key={link.href}>
              <Link href={link.href} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '11px 14px', color: isActive(link.href) ? '#3b5bfc' : '#374151',
                textDecoration: 'none', fontWeight: isActive(link.href) ? 700 : 500,
                fontSize: '15px', borderRadius: '10px',
                background: isActive(link.href) ? '#eef1ff' : 'transparent',
                marginBottom: '2px',
              }}>
                <span>{link.emoji}</span> {link.label}
              </Link>
              {link.submenu && (
                <div style={{ paddingLeft: '20px', marginBottom: '4px' }}>
                  {link.submenu.map((sub) => (
                    <Link key={sub.href} href={sub.href} style={{
                      display: 'block', padding: '8px 14px',
                      color: '#6b7280', textDecoration: 'none',
                      fontSize: '14px', borderRadius: '8px', marginBottom: '2px',
                    }}>
                      → {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── MOBILE MENU ── */}
      {isMobileOpen && (
        <div style={{
          background: '#ffffff', borderTop: '1px solid #e5e9f0',
          padding: '12px 16px 20px', animation: 'navFade 0.2s ease',
        }}>
          {navLinks.map((link) => (
            <div key={link.href}>
              <Link href={link.href} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '11px 14px', color: isActive(link.href) ? '#3b5bfc' : '#374151',
                textDecoration: 'none', fontWeight: isActive(link.href) ? 700 : 500,
                fontSize: '15px', borderRadius: '10px',
                background: isActive(link.href) ? '#eef1ff' : 'transparent',
                marginBottom: '2px',
              }}>
                <span>{link.emoji}</span> {link.label}
              </Link>
              {link.submenu && (
                <div style={{ paddingLeft: '20px', marginBottom: '4px' }}>
                  {link.submenu.map((sub) => (
                    <Link key={sub.href} href={sub.href} style={{
                      display: 'block', padding: '8px 14px',
                      color: '#6b7280', textDecoration: 'none',
                      fontSize: '14px', borderRadius: '8px', marginBottom: '2px',
                    }}>
                      → {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .sec-desktop-nav { display: none !important; }
          .sec-hamburger { display: flex !important; }
        }
        @keyframes navFade {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </nav>
  );
}
