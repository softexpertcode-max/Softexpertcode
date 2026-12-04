'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { ChevronDown, X, Menu, Globe, Smartphone, Settings, Bot, Palette, TrendingUp, FileText, Mail, BookOpen, CheckCircle2 } from 'lucide-react';

// ── SOLUTIONS MEGA-MENU DATA ──
const solutionsCategories = [
  {
    key: 'DEVELOPMENT',
    label: 'Development',
    services: [
      { label: 'Web Development', desc: 'Fast, beautiful websites & web apps', href: '/services/web-development', icon: Globe },
      { label: 'Mobile App Development', desc: 'iOS & Android apps users love', href: '/services/mobile-app', icon: Smartphone },
      { label: 'Custom Software', desc: 'Tailored solutions for your workflow', href: '/services/custom-software', icon: Settings },
    ],
  },
  {
    key: 'AUTOMATION',
    label: 'Automation',
    services: [
      { label: 'AI & Automation', desc: 'Smart automations that save hours', href: '/services/ai-automation', icon: Bot },
    ],
  },
  {
    key: 'DESIGN',
    label: 'Design',
    services: [
      { label: 'UI/UX Design', desc: 'Designs that convert & delight', href: '/services/ui-ux-design', icon: Palette },
    ],
  },
  {
    key: 'DIGITAL MARKETING',
    label: 'Digital Marketing',
    services: [
      { label: 'Digital Marketing', desc: 'Data-backed marketing that converts', href: '/services/digital-marketing', icon: TrendingUp },
    ],
  },
  {
    key: 'QUALITY ASSURANCE',
    label: 'Quality Assurance',
    services: [
      { label: 'QA & Software Testing', desc: 'Bug-free releases with manual & automated QA', href: '/services/qa-testing', icon: CheckCircle2 },
    ],
  },
];

// ── RESOURCES SUBMENU ──
const resourcesItems = [
  { label: 'Blog', desc: 'Tips, guides & insights', href: '/blog', icon: BookOpen },
  { label: 'Contact Us', desc: 'Let\'s start a conversation', href: '/contact', icon: Mail },
];

export function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [activeCat, setActiveCat] = useState('DEVELOPMENT');
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const openWithDelay = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(key);
  };
  const closeWithDelay = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };

  const activeCatServices = solutionsCategories.find(c => c.key === activeCat)?.services ?? solutionsCategories[0].services;

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999,
      transition: 'all 0.35s ease',
      background: scrolled ? 'rgba(8, 12, 28, 0.96)' : 'rgba(8, 12, 28, 0.72)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(255,255,255,0.06)',
      boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.5)' : 'none',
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
            background: 'rgba(255, 255, 255, 0.92)',
            border: '1px solid rgba(255, 255, 255, 0.98)',
            boxShadow: '0 2px 12px rgba(255, 255, 255, 0.16)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
          }}>
            <Image src="/logo.png" alt="SoftExpertCode" width={30} height={30} style={{ objectFit: 'contain' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
            <span style={{ fontSize: '16px', fontWeight: 800, letterSpacing: '-0.4px' }}>
              <span style={{ color: '#4361EE' }}>Soft</span>
              <span style={{ color: '#FFB347' }}>Expert</span>
              <span style={{ color: '#4DD9E5' }}>Code</span>
            </span>
            <span style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '1.4px', textTransform: 'uppercase', color: '#00D4FF' }}>
              Software Solutions
            </span>
          </div>
        </Link>

        {/* ── DESKTOP NAV ── */}
        <div className="sec-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>

            {/* Home */}
            <Link href="/" style={{
              padding: '8px 14px', textDecoration: 'none',
              color: isActive('/') ? '#4DD9E5' : '#ffffff',
              fontWeight: isActive('/') ? 600 : 500, fontSize: '15px',
              transition: 'color 0.2s ease', borderRadius: '8px',
            }}
              onMouseEnter={e => { if (!isActive('/')) (e.currentTarget as HTMLElement).style.color = '#4DD9E5'; }}
              onMouseLeave={e => { if (!isActive('/')) (e.currentTarget as HTMLElement).style.color = '#ffffff'; }}
            >
              Home
            </Link>

            {/* Company */}
            <Link href="/about" style={{
              padding: '8px 14px', textDecoration: 'none',
              color: isActive('/about') ? '#4DD9E5' : '#ffffff',
              fontWeight: isActive('/about') ? 600 : 500, fontSize: '15px',
              transition: 'color 0.2s ease', borderRadius: '8px',
            }}
              onMouseEnter={e => { if (!isActive('/about')) (e.currentTarget as HTMLElement).style.color = '#4DD9E5'; }}
              onMouseLeave={e => { if (!isActive('/about')) (e.currentTarget as HTMLElement).style.color = '#ffffff'; }}
            >
              Company
            </Link>

            {/* Services MEGA-MENU */}
            <div
              style={{ position: 'relative' }}
              onMouseEnter={() => openWithDelay('solutions')}
              onMouseLeave={closeWithDelay}
            >
              <button style={{
                display: 'flex', alignItems: 'center', gap: '5px',
                padding: '8px 14px', background: 'transparent', border: 'none',
                cursor: 'pointer', fontFamily: 'inherit',
                color: isActive('/services') ? '#4DD9E5' : '#ffffff',
                fontWeight: isActive('/services') ? 600 : 500,
                fontSize: '15px', transition: 'color 0.2s ease', borderRadius: '8px',
              }}>
                Services
                <ChevronDown size={15} style={{
                  transition: 'transform 0.2s ease',
                  transform: openMenu === 'solutions' ? 'rotate(180deg)' : 'rotate(0)',
                  opacity: 0.85,
                }} />
              </button>

              {openMenu === 'solutions' && (
                <div
                  style={{
                    position: 'fixed', top: '74px', left: 0, right: 0,
                    zIndex: 998, paddingTop: '0px',
                  }}
                  onMouseEnter={() => openWithDelay('solutions')}
                  onMouseLeave={closeWithDelay}
                >
                  <div style={{
                    maxWidth: '1280px', margin: '0 auto',
                    background: 'rgba(10, 14, 32, 0.98)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderTop: 'none',
                    borderRadius: '0 0 24px 24px',
                    boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
                    backdropFilter: 'blur(24px)',
                    overflow: 'hidden',
                  }}>
                    {/* Header row */}
                    <div style={{
                      padding: '20px 32px 12px',
                      borderBottom: '1px solid rgba(255,255,255,0.08)',
                    }}>
                      <div style={{ color: '#4DD9E5', fontWeight: 700, fontSize: '13px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Our Services</div>
                      <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px', marginTop: '2px' }}>
                        Building the future, one project at a time
                      </div>
                    </div>

                    <div style={{ display: 'flex' }}>
                      {/* Left: Category Tabs */}
                      <div style={{
                        width: '220px', flexShrink: 0,
                        borderRight: '1px solid rgba(255,255,255,0.08)',
                        padding: '16px 12px',
                      }}>
                        {solutionsCategories.map(cat => (
                          <button
                            key={cat.key}
                            onMouseEnter={() => setActiveCat(cat.key)}
                            onClick={() => setActiveCat(cat.key)}
                            style={{
                              display: 'block', width: '100%', textAlign: 'left',
                              padding: '11px 16px', borderRadius: '10px',
                              background: activeCat === cat.key ? 'linear-gradient(135deg, #4361EE, #4DD9E5)' : 'transparent',
                              border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                              color: activeCat === cat.key ? '#ffffff' : 'rgba(255,255,255,0.65)',
                              fontWeight: activeCat === cat.key ? 700 : 500,
                              fontSize: '13px', letterSpacing: '0.5px',
                              textTransform: 'uppercase', marginBottom: '2px',
                              transition: 'all 0.15s ease',
                            }}
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>

                      {/* Center: Services list */}
                      <div style={{ flex: 1, padding: '20px 24px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', alignContent: 'start' }}>
                        <div style={{ gridColumn: '1/-1', color: '#4DD9E5', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>
                          Services
                        </div>
                        {activeCatServices.map(svc => {
                          const Icon = svc.icon;
                          return (
                            <Link key={svc.href} href={svc.href}
                              style={{
                                display: 'flex', alignItems: 'flex-start', gap: '12px',
                                padding: '14px 16px', borderRadius: '12px',
                                textDecoration: 'none',
                                background: isActive(svc.href) ? 'rgba(77,217,229,0.1)' : 'rgba(255,255,255,0.03)',
                                border: isActive(svc.href) ? '1px solid rgba(77,217,229,0.25)' : '1px solid transparent',
                                transition: 'all 0.15s ease',
                              }}
                              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; }}
                              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = isActive(svc.href) ? 'rgba(77,217,229,0.1)' : 'rgba(255,255,255,0.03)'; (e.currentTarget as HTMLElement).style.borderColor = isActive(svc.href) ? 'rgba(77,217,229,0.25)' : 'transparent'; }}
                            >
                              <div style={{
                                width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0,
                                background: 'rgba(67,97,238,0.16)', border: '1px solid rgba(77,217,229,0.25)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                              }}>
                                <Icon size={18} color="#4DD9E5" />
                              </div>
                              <div>
                                <div style={{ color: '#ffffff', fontWeight: 600, fontSize: '14px', marginBottom: '2px' }}>{svc.label}</div>
                                <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '12px', lineHeight: '1.4' }}>{svc.desc}</div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      {/* Right: Engagement panel */}
                      <div style={{
                        width: '220px', flexShrink: 0,
                        borderLeft: '1px solid rgba(255,255,255,0.08)',
                        padding: '20px 20px',
                        background: 'rgba(67,97,238,0.05)',
                      }}>
                        <div style={{ color: '#FFB347', fontWeight: 700, fontSize: '13px', marginBottom: '4px' }}>Engagement Mode</div>
                        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', marginBottom: '16px' }}>Your success is our code</div>
                        {[
                          { label: 'Project Based', desc: 'Fixed scope & budget' },
                          { label: 'Retainer', desc: 'Ongoing monthly support' },
                          { label: 'Staff Aug', desc: 'Extend your team with us' },
                        ].map(mode => (
                          <div key={mode.label} style={{
                            padding: '12px', borderRadius: '10px', marginBottom: '8px',
                            background: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(255,255,255,0.08)',
                          }}>
                            <div style={{ color: '#ffffff', fontWeight: 600, fontSize: '13px' }}>{mode.label}</div>
                            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px' }}>{mode.desc}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Resources dropdown */}
            <div
              style={{ position: 'relative' }}
              onMouseEnter={() => openWithDelay('resources')}
              onMouseLeave={closeWithDelay}
            >
              <button style={{
                display: 'flex', alignItems: 'center', gap: '5px',
                padding: '8px 14px', background: 'transparent', border: 'none',
                cursor: 'pointer', fontFamily: 'inherit',
                color: '#ffffff', fontWeight: 500,
                fontSize: '15px', transition: 'color 0.2s ease', borderRadius: '8px',
              }}>
                Resources
                <ChevronDown size={15} style={{
                  transition: 'transform 0.2s ease',
                  transform: openMenu === 'resources' ? 'rotate(180deg)' : 'rotate(0)',
                  opacity: 0.85,
                }} />
              </button>

              {openMenu === 'resources' && (
                <div
                  style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', paddingTop: '8px', zIndex: 100 }}
                  onMouseEnter={() => openWithDelay('resources')}
                  onMouseLeave={closeWithDelay}
                >
                  <div style={{
                    background: 'rgba(10,14,32,0.98)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '14px', padding: '8px',
                    minWidth: '240px',
                    boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(20px)',
                  }}>
                    {resourcesItems.map(item => {
                      const Icon = item.icon;
                      return (
                        <Link key={item.href} href={item.href} style={{
                          display: 'flex', alignItems: 'center', gap: '12px',
                          padding: '11px 14px', color: 'rgba(255,255,255,0.82)',
                          textDecoration: 'none', borderRadius: '10px',
                          fontSize: '14px', transition: 'all 0.15s ease',
                        }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.color = '#ffffff'; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.82)'; }}
                        >
                          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(67,97,238,0.14)', border: '1px solid rgba(77,217,229,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <Icon size={15} color="#4DD9E5" />
                          </div>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '14px', color: '#ffffff' }}>{item.label}</div>
                            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{item.desc}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Case Studies */}
            <Link href="/case-studies" style={{
              padding: '8px 14px', textDecoration: 'none',
              color: isActive('/case-studies') ? '#4DD9E5' : '#ffffff',
              fontWeight: isActive('/case-studies') ? 600 : 500, fontSize: '15px',
              transition: 'color 0.2s ease', borderRadius: '8px',
            }}
              onMouseEnter={e => { if (!isActive('/case-studies')) (e.currentTarget as HTMLElement).style.color = '#4DD9E5'; }}
              onMouseLeave={e => { if (!isActive('/case-studies')) (e.currentTarget as HTMLElement).style.color = '#ffffff'; }}
            >
              Case Studies
            </Link>
          </div>

          {/* Contact Us pill */}
          <Link href="/contact" className="nav-contact-btn" style={{
            background: isActive('/contact') ? 'linear-gradient(135deg, #3B5BFF 0%, #00D4FF 100%)' : undefined,
            borderColor: isActive('/contact') ? '#00D4FF' : undefined,
          }}>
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
          maxHeight: '80vh', overflowY: 'auto',
        }}>
          {/* Home */}
          <Link href="/" style={{ display: 'block', padding: '12px 14px', borderRadius: '10px', color: isActive('/') ? '#4DD9E5' : '#ffffff', textDecoration: 'none', fontWeight: isActive('/') ? 700 : 500, fontSize: '15px', marginBottom: '2px' }}>Home</Link>
          <Link href="/about" style={{ display: 'block', padding: '12px 14px', borderRadius: '10px', color: isActive('/about') ? '#4DD9E5' : '#ffffff', textDecoration: 'none', fontWeight: isActive('/about') ? 700 : 500, fontSize: '15px', marginBottom: '2px' }}>Company</Link>

          {/* Services mobile */}
          <div style={{ padding: '12px 14px', color: '#4DD9E5', fontWeight: 700, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Services</div>
          <div style={{ paddingLeft: '14px', marginBottom: '6px' }}>
            {solutionsCategories.flatMap(c => c.services).map(svc => (
              <Link key={svc.href} href={svc.href} style={{ display: 'block', padding: '9px 14px', color: isActive(svc.href) ? '#4DD9E5' : 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '14px', borderRadius: '8px', marginBottom: '2px' }}>
                {svc.label}
              </Link>
            ))}
          </div>

          {/* Resources mobile */}
          <div style={{ padding: '12px 14px', color: '#4DD9E5', fontWeight: 700, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Resources</div>
          <div style={{ paddingLeft: '14px', marginBottom: '6px' }}>
            {resourcesItems.map(item => (
              <Link key={item.href} href={item.href} style={{ display: 'block', padding: '9px 14px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '14px', borderRadius: '8px', marginBottom: '2px' }}>
                {item.label}
              </Link>
            ))}
          </div>

          <Link href="/case-studies" style={{ display: 'block', padding: '12px 14px', borderRadius: '10px', color: isActive('/case-studies') ? '#4DD9E5' : '#ffffff', textDecoration: 'none', fontWeight: 500, fontSize: '15px', marginBottom: '2px' }}>Case Studies</Link>

          <Link href="/contact" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginTop: '14px', padding: '12px',
            borderRadius: '50px', border: '1.5px solid #ffffff',
            color: '#ffffff', textDecoration: 'none', fontWeight: 600, fontSize: '15px',
          }}>
            Contact Us
          </Link>
        </div>
      )}

      <style>{`
        .nav-contact-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 10px 26px;
          border-radius: 50px;
          text-decoration: none;
          background: rgba(255, 255, 255, 0.06);
          border: 1.5px solid rgba(255, 255, 255, 0.35);
          color: #ffffff;
          font-weight: 600;
          font-size: 14px;
          transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .nav-contact-btn:hover {
          background: linear-gradient(135deg, #3B5BFF 0%, #00D4FF 100%);
          border-color: #00D4FF;
          color: #ffffff;
          transform: translateY(-2px) scale(1.03);
          box-shadow: 0 10px 28px rgba(0, 212, 255, 0.38), 0 4px 14px rgba(59, 91, 255, 0.42);
        }
        @media (max-width: 1050px) {
          .sec-desktop-nav { display: none !important; }
          .sec-hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
