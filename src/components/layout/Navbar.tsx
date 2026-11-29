'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { ChevronDown, X, Menu } from 'lucide-react';

interface SubMenuItem {
  label: string;
  href: string;
}

interface NavLinkItem {
  label: string;
  href: string;
  submenu?: SubMenuItem[];
}

const navLinks: NavLinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Company', href: '/about' },
  {
    label: 'Solutions',
    href: '/services',
    submenu: [
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Mobile App Development', href: '/services/mobile-app' },
      { label: 'Custom Software', href: '/services/custom-software' },
      { label: 'AI & Automation', href: '/services/ai-automation' },
      { label: 'UI/UX Design', href: '/services/ui-ux-design' },
      { label: 'Digital Marketing', href: '/services/digital-marketing' },
    ],
  },
  {
    label: 'Resources',
    href: '/process',
    submenu: [
      { label: 'Our Process', href: '/process' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms & Conditions', href: '/terms' },
    ],
  },
  { label: 'Our Process', href: '/process' },
];

export function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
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
      transition: 'all 0.35s ease',
      background: scrolled
        ? 'rgba(8, 12, 28, 0.94)'
        : 'rgba(8, 12, 28, 0.65)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: scrolled
        ? '1px solid rgba(255, 255, 255, 0.1)'
        : '1px solid rgba(255, 255, 255, 0.06)',
      boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.4)' : 'none',
    }}>
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        padding: '0 28px', height: '74px',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: '24px',
      }}>

        {/* ── LOGO ── */}
        <Link href="/" style={{
          display: 'flex', alignItems: 'center',
          gap: '12px', textDecoration: 'none', flexShrink: 0,
        }}>
          <div style={{
            width: '42px', height: '42px', borderRadius: '12px',
            background: 'linear-gradient(135deg, rgba(59,91,255,0.28) 0%, rgba(0,212,255,0.18) 100%)',
            border: '1px solid rgba(59,91,255,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
          }}>
            <Image
              src="/logo.png"
              alt="SoftExpertCode"
              width={30}
              height={30}
              style={{ objectFit: 'contain' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
            <span style={{ fontSize: '16px', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.4px' }}>
              SoftExpertCode
            </span>
            <span style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '1.4px', textTransform: 'uppercase', color: '#00D4FF' }}>
              Software Solutions
            </span>
          </div>
        </Link>

        {/* ── DESKTOP NAV + CONTACT PILL ── */}
        <div className="sec-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '26px' }}>
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <div key={link.label} style={{ position: 'relative' }}>
                  {link.submenu ? (
                    <div
                      onMouseEnter={() => setOpenSubmenu(link.label)}
                      onMouseLeave={() => setOpenSubmenu(null)}
                    >
                      <button style={{
                        display: 'flex', alignItems: 'center', gap: '5px',
                        padding: '8px 2px',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer', fontFamily: 'inherit',
                        color: active ? '#10B981' : '#ffffff',
                        fontWeight: active ? 600 : 500,
                        fontSize: '15px', transition: 'color 0.2s ease',
                      }}>
                        {link.label}
                        <ChevronDown size={15} style={{
                          transition: 'transform 0.2s ease',
                          transform: openSubmenu === link.label ? 'rotate(180deg)' : 'rotate(0)',
                          opacity: 0.85,
                        }} />
                      </button>

                      {openSubmenu === link.label && (
                        <div style={{
                          position: 'absolute', top: '100%', left: '50%',
                          transform: 'translateX(-50%)', paddingTop: '10px',
                          zIndex: 100,
                        }}>
                          <div style={{
                            background: 'rgba(10,15,35,0.97)',
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: '14px', padding: '8px',
                            minWidth: '220px',
                            boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
                            backdropFilter: 'blur(20px)',
                          }}>
                            {link.submenu.map((sub) => (
                              <Link key={sub.href} href={sub.href} style={{
                                display: 'block', padding: '10px 14px',
                                color: isActive(sub.href) ? '#10B981' : 'rgba(255,255,255,0.82)',
                                textDecoration: 'none', borderRadius: '10px',
                                fontSize: '14px', fontWeight: isActive(sub.href) ? 600 : 400,
                                background: isActive(sub.href) ? 'rgba(16,185,129,0.1)' : 'transparent',
                                transition: 'all 0.15s ease',
                              }}
                                onMouseEnter={e => { if (!isActive(sub.href)) { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLElement).style.color = '#ffffff'; } }}
                                onMouseLeave={e => { if (!isActive(sub.href)) { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.82)'; } }}
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link href={link.href} style={{
                      display: 'inline-block',
                      padding: '8px 2px', textDecoration: 'none',
                      color: active ? '#10B981' : '#ffffff',
                      fontWeight: active ? 600 : 500,
                      fontSize: '15px', transition: 'color 0.2s ease',
                    }}
                      onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.color = '#10B981'; }}
                      onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.color = '#ffffff'; }}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* ── CONTACT US OUTLINE PILL ── */}
          <Link
            href="/contact"
            style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              padding: '10px 26px', borderRadius: '50px', textDecoration: 'none',
              background: isActive('/contact') ? '#ffffff' : 'transparent',
              border: '1.5px solid rgba(255,255,255,0.88)',
              color: isActive('/contact') ? '#080c1c' : '#ffffff',
              fontWeight: 600, fontSize: '14px',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = '#ffffff';
              (e.currentTarget as HTMLElement).style.color = '#080c1c';
            }}
            onMouseLeave={e => {
              if (!isActive('/contact')) {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
                (e.currentTarget as HTMLElement).style.color = '#ffffff';
              }
            }}
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="sec-hamburger"
          aria-label="Toggle Menu"
          style={{
            display: 'none', width: '42px', height: '42px',
            borderRadius: '10px',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.15)',
            cursor: 'pointer', alignItems: 'center',
            justifyContent: 'center', color: 'white',
          }}
        >
          {isMobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* ── MOBILE MENU ── */}
      {isMobileOpen && (
        <div style={{
          background: 'rgba(8,12,28,0.98)',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          padding: '14px 20px 22px',
          backdropFilter: 'blur(20px)',
        }}>
          {navLinks.map((link) => (
            <div key={link.label}>
              <Link href={link.href} style={{
                display: 'block',
                padding: '12px 14px', borderRadius: '10px',
                color: isActive(link.href) ? '#10B981' : '#ffffff',
                textDecoration: 'none',
                fontWeight: isActive(link.href) ? 700 : 500,
                fontSize: '15px',
                background: isActive(link.href) ? 'rgba(16,185,129,0.1)' : 'transparent',
                marginBottom: '2px',
              }}>
                {link.label}
              </Link>
              {link.submenu && (
                <div style={{ paddingLeft: '18px', marginBottom: '6px' }}>
                  {link.submenu.map((sub) => (
                    <Link key={sub.href} href={sub.href} style={{
                      display: 'block', padding: '8px 14px',
                      color: 'rgba(255,255,255,0.6)', textDecoration: 'none',
                      fontSize: '14px', borderRadius: '8px', marginBottom: '2px',
                    }}>
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/contact" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginTop: '14px', padding: '12px',
            borderRadius: '50px',
            border: '1.5px solid #ffffff',
            color: '#ffffff', textDecoration: 'none',
            fontWeight: 600, fontSize: '15px',
          }}>
            Contact Us
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 960px) {
          .sec-desktop-nav { display: none !important; }
          .sec-hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
