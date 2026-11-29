'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { LogoSVG } from '@/components/ui/LogoSVG';
import { ChevronDown, Sun, Moon, X, Menu } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    submenu: [
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'SQA', href: '/services/sqa' },
      { label: 'AI Automation', href: '/services/ai-automation' },
      { label: 'Digital Marketing', href: '/services/digital-marketing' },
      { label: 'Social Media Management', href: '/services/social-media' },
      { label: 'Digital Growth', href: '/services/digital-growth' },
    ],
  },
  { label: 'Our Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setOpenSubmenu(null);
  }, [pathname]);

  const isActive = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href));

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 500,
        transition: 'all 0.3s ease',
        background: isScrolled
          ? 'rgba(10, 15, 30, 0.95)'
          : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
        padding: isScrolled ? '12px 0' : '20px 0',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <Image src="/logo.png" alt="SoftExpertCode logo" width={36} height={36} className="logo-svg" />
          <span className="logo-text">
            SOFT<span style={{ color: 'var(--cyan)' }}>EXPERT</span> CODE
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav">
          {navLinks.map((link) => (
            <div key={link.href} style={{ position: 'relative' }}>
              {link.submenu ? (
                <div
                  onMouseEnter={() => setOpenSubmenu(link.label)}
                  onMouseLeave={() => setOpenSubmenu(null)}
                >
                  <button
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '8px 14px',
                      borderRadius: '8px',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      color: isActive(link.href) ? 'var(--primary)' : 'rgba(255,255,255,0.85)',
                      fontWeight: isActive(link.href) ? 600 : 500,
                      fontSize: '14px',
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {link.label}
                    <ChevronDown size={14} style={{ transition: 'transform 0.2s', transform: openSubmenu === link.label ? 'rotate(180deg)' : 'rotate(0)' }} />
                  </button>

                  {openSubmenu === link.label && (
                    <div style={{
                      position: 'absolute',
                      top: '100%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      marginTop: '8px',
                      background: '#111827',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '16px',
                      padding: '8px',
                      minWidth: '220px',
                      boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                      zIndex: 100,
                      animation: 'fadeInUp 0.2s ease',
                    }}>
                      {link.submenu.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          style={{
                            display: 'block',
                            padding: '10px 16px',
                            color: isActive(sub.href) ? 'var(--primary)' : 'rgba(255,255,255,0.8)',
                            textDecoration: 'none',
                            borderRadius: '10px',
                            fontSize: '14px',
                            fontWeight: isActive(sub.href) ? 600 : 400,
                            transition: 'all 0.2s ease',
                            background: isActive(sub.href) ? 'rgba(59, 91, 255, 0.1)' : 'transparent',
                          }}
                          onMouseEnter={(e) => { if (!isActive(sub.href)) { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)'; (e.currentTarget as HTMLElement).style.color = 'white'; } }}
                          onMouseLeave={(e) => { if (!isActive(sub.href)) { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.8)'; } }}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={link.href}
                  style={{
                    display: 'block',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: isActive(link.href) ? 'var(--primary)' : 'rgba(255,255,255,0.85)',
                    fontWeight: isActive(link.href) ? 600 : 500,
                    fontSize: '14px',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Right actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle theme"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.1)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                transition: 'all 0.2s ease',
              }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          )}

          <Link href="/contact" className="btn-primary" style={{ padding: '10px 22px', fontSize: '14px', display: 'none' }}>
            Get Started
          </Link>

          <Link href="/contact" style={{
            padding: '10px 22px',
            borderRadius: '50px',
            background: 'linear-gradient(135deg, var(--primary), var(--cyan))',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '14px',
            transition: 'all 0.3s ease',
          }}>
            Get Started
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Menu"
            style={{
              display: 'none',
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.1)',
              cursor: 'pointer',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
            }}
            className="mobile-menu-btn"
          >
            {isMobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileOpen && (
        <div style={{
          background: '#111827',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          padding: '16px',
          animation: 'fadeInUp 0.2s ease',
        }}>
          {navLinks.map((link) => (
            <div key={link.href}>
              <Link
                href={link.href}
                style={{
                  display: 'block',
                  padding: '12px 16px',
                  color: isActive(link.href) ? 'var(--primary)' : 'rgba(255,255,255,0.85)',
                  textDecoration: 'none',
                  fontWeight: isActive(link.href) ? 600 : 500,
                  fontSize: '15px',
                  borderRadius: '10px',
                  background: isActive(link.href) ? 'rgba(59,91,255,0.1)' : 'transparent',
                  marginBottom: '4px',
                }}
              >
                {link.label}
              </Link>
              {link.submenu && (
                <div style={{ paddingLeft: '16px', marginBottom: '8px' }}>
                  {link.submenu.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      style={{
                        display: 'block',
                        padding: '8px 16px',
                        color: 'rgba(255,255,255,0.6)',
                        textDecoration: 'none',
                        fontSize: '14px',
                        borderRadius: '8px',
                        marginBottom: '2px',
                      }}
                    >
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
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </nav>
  );
}
