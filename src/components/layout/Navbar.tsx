'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { ChevronDown, X, Menu, ArrowRight } from 'lucide-react';

const navLinks = [
  { label: 'Home',        href: '/'         },
  { label: 'About Us',    href: '/about'    },
  {
    label: 'Services', href: '/services',
    submenu: [
      { label: 'Web Development',   href: '/services/web-development' },
      { label: 'SQA Testing',       href: '/services/sqa' },
      { label: 'AI Automation',     href: '/services/ai-automation' },
      { label: 'Digital Marketing', href: '/services/digital-marketing' },
      { label: 'Social Media',      href: '/services/social-media' },
      { label: 'Digital Growth',    href: '/services/digital-growth' },
    ],
  },
  { label: 'Our Process', href: '/process'  },
  { label: 'Contact',     href: '/contact'  },
];

export function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu]   = useState<string | null>(null);
  const [scrolled, setScrolled]         = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setOpenSubmenu(null);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999,
      transition: 'all 0.4s ease',
      background: scrolled
        ? 'rgba(8, 12, 30, 0.92)'
        : 'rgba(8, 12, 30, 0.55)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: scrolled
        ? '1px solid rgba(59, 91, 255, 0.25)'
        : '1px solid rgba(255,255,255,0.06)',
      boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.4)' : 'none',
    }}>

      {/* ── MAIN BAR ── */}
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        padding: '0 28px', height: '72px',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: '24px',
      }}>

        {/* ── LOGO ── */}
        <Link href="/" style={{
          display: 'flex', alignItems: 'center',
          gap: '12px', textDecoration: 'none', flexShrink: 0,
        }}>
          {/* Logo icon with glow */}
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute', inset: '-4px',
              background: 'radial-gradient(circle, rgba(59,91,255,0.5) 0%, transparent 70%)',
              borderRadius: '16px', filter: 'blur(8px)',
            }} />
            <div style={{
              position: 'relative',
              width: '46px', height: '46px', borderRadius: '14px',
              background: 'linear-gradient(135deg, rgba(59,91,255,0.3) 0%, rgba(0,212,255,0.2) 100%)',
              border: '1px solid rgba(59,91,255,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              overflow: 'hidden',
            }}>
              <Image
                src="/logo.png"
                alt="SoftExpertCode"
                width={34}
                height={34}
                style={{ objectFit: 'contain', filter: 'brightness(1.1)' }}
              />
            </div>
          </div>

          {/* Brand text */}
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
            <span style={{
              fontSize: '16px', fontWeight: 800, letterSpacing: '-0.5px',
              background: 'linear-gradient(90deg, #ffffff 0%, #c7d2fe 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              SoftExpertCode
            </span>
            <span style={{
              fontSize: '10px', fontWeight: 600, letterSpacing: '1.5px',
              textTransform: 'uppercase',
              background: 'linear-gradient(90deg, #3b5bfc, #00d4ff)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Software Solutions
            </span>
          </div>
        </Link>

        {/* ── DESKTOP NAV ── */}
        <div className="sec-desktop-nav" style={{
          display: 'flex', alignItems: 'center',
          gap: '2px', flex: 1, justifyContent: 'center',
        }}>
          {navLinks.map((link) => (
            <div key={link.href} style={{ position: 'relative' }}>
              {link.submenu ? (
                <div
                  onMouseEnter={() => setOpenSubmenu(link.label)}
                  onMouseLeave={() => setOpenSubmenu(null)}
                >
                  <button style={{
                    display: 'flex', alignItems: 'center', gap: '5px',
                    padding: '8px 16px', borderRadius: '8px',
                    background: isActive(link.href) ? 'rgba(59,91,255,0.15)' : 'transparent',
                    border: isActive(link.href) ? '1px solid rgba(59,91,255,0.3)' : '1px solid transparent',
                    cursor: 'pointer', fontFamily: 'inherit',
                    color: isActive(link.href) ? '#818cf8' : 'rgba(255,255,255,0.8)',
                    fontWeight: isActive(link.href) ? 600 : 400,
                    fontSize: '14px', transition: 'all 0.2s ease',
                  }}>
                    {link.label}
                    <ChevronDown size={13} style={{
                      transition: 'transform 0.2s',
                      transform: openSubmenu === link.label ? 'rotate(180deg)' : 'rotate(0)',
                      color: 'rgba(255,255,255,0.5)',
                    }} />
                  </button>

                  {openSubmenu === link.label && (
                    <div style={{
                      position: 'absolute', top: 'calc(100% + 8px)', left: '50%',
                      transform: 'translateX(-50%)',
                      background: 'rgba(10,15,35,0.97)',
                      border: '1px solid rgba(59,91,255,0.2)',
                      borderRadius: '16px', padding: '8px',
                      minWidth: '220px',
                      boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
                      backdropFilter: 'blur(20px)',
                      zIndex: 100, animation: 'navFade 0.15s ease',
                    }}>
                      {link.submenu.map((sub) => (
                        <Link key={sub.href} href={sub.href} style={{
                          display: 'block', padding: '10px 14px',
                          color: isActive(sub.href) ? '#818cf8' : 'rgba(255,255,255,0.75)',
                          textDecoration: 'none', borderRadius: '10px',
                          fontSize: '14px', fontWeight: isActive(sub.href) ? 600 : 400,
                          background: isActive(sub.href) ? 'rgba(59,91,255,0.12)' : 'transparent',
                          transition: 'all 0.15s ease',
                        }}
                          onMouseEnter={e => { if (!isActive(sub.href)) { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)'; (e.currentTarget as HTMLElement).style.color = 'white'; } }}
                          onMouseLeave={e => { if (!isActive(sub.href)) { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.75)'; } }}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link href={link.href} style={{
                  display: 'flex', alignItems: 'center', gap: '5px',
                  padding: '8px 16px', borderRadius: '8px', textDecoration: 'none',
                  background: isActive(link.href) ? 'rgba(59,91,255,0.15)' : 'transparent',
                  border: isActive(link.href) ? '1px solid rgba(59,91,255,0.3)' : '1px solid transparent',
                  color: isActive(link.href) ? '#818cf8' : 'rgba(255,255,255,0.8)',
                  fontWeight: isActive(link.href) ? 600 : 400,
                  fontSize: '14px', transition: 'all 0.2s ease',
                }}
                  onMouseEnter={e => { if (!isActive(link.href)) { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLElement).style.color = 'white'; } }}
                  onMouseLeave={e => { if (!isActive(link.href)) { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.8)'; } }}
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* ── CTA BUTTON ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <Link
            href="/contact"
            className="sec-cta-btn"
            style={{
              display: 'flex', alignItems: 'center', gap: '7px',
              padding: '10px 22px', borderRadius: '50px', textDecoration: 'none',
              background: 'linear-gradient(135deg, #3b5bfc 0%, #00d4ff 100%)',
              color: '#ffffff', fontWeight: 700, fontSize: '14px',
              boxShadow: '0 4px 20px rgba(59,91,255,0.4)',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 28px rgba(59,91,255,0.55)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(59,91,255,0.4)';
            }}
          >
            Get Started <ArrowRight size={15} />
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="sec-hamburger"
            style={{
              display: 'none', width: '42px', height: '42px',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              cursor: 'pointer', alignItems: 'center',
              justifyContent: 'center', color: 'white',
            }}
          >
            {isMobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* ── MOBILE MENU ── */}
      {isMobileOpen && (
        <div style={{
          background: 'rgba(8,12,30,0.98)',
          borderTop: '1px solid rgba(59,91,255,0.15)',
          padding: '12px 20px 20px',
          backdropFilter: 'blur(20px)',
        }}>
          {navLinks.map((link) => (
            <div key={link.href}>
              <Link href={link.href} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '12px 14px', borderRadius: '10px',
                color: isActive(link.href) ? '#818cf8' : 'rgba(255,255,255,0.85)',
                textDecoration: 'none',
                fontWeight: isActive(link.href) ? 700 : 500,
                fontSize: '15px',
                background: isActive(link.href) ? 'rgba(59,91,255,0.12)' : 'transparent',
                marginBottom: '2px',
              }}>
                {link.label}
              </Link>
              {link.submenu && (
                <div style={{ paddingLeft: '20px', marginBottom: '4px' }}>
                  {link.submenu.map((sub) => (
                    <Link key={sub.href} href={sub.href} style={{
                      display: 'block', padding: '8px 14px',
                      color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                      fontSize: '14px', borderRadius: '8px', marginBottom: '2px',
                    }}>
                      → {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/contact" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            marginTop: '12px', padding: '13px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #3b5bfc, #00d4ff)',
            color: 'white', textDecoration: 'none',
            fontWeight: 700, fontSize: '15px',
          }}>
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .sec-desktop-nav { display: none !important; }
          .sec-cta-btn { display: none !important; }
          .sec-hamburger { display: flex !important; }
        }
        @keyframes navFade {
          from { opacity: 0; transform: translateY(-6px) translateX(-50%); }
          to   { opacity: 1; transform: translateY(0)   translateX(-50%); }
        }
      `}</style>
    </nav>
  );
}
