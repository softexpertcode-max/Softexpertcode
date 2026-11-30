'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, Code2, Bot, ShieldCheck, TrendingUp, Share2, Rocket, Star, Users, Briefcase, CheckCircle2, ChevronDown } from 'lucide-react';
import contentData from '@/data/content.json';
import { ReviewsSection } from '@/components/sections/ReviewsSection';

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string; style?: React.CSSProperties }>> = {
  Code2, Bot, ShieldCheck, TrendingUp, Share2, Rocket,
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const stats = [
  { label: 'Projects Delivered', value: '100+', icon: Briefcase, color: '#3B5BFF' },
  { label: 'Happy Clients', value: '50+', icon: Users, color: '#00D4FF' },
  { label: 'Team Experts', value: '15+', icon: Star, color: '#FFB347' },
  { label: 'Years Active', value: '3+', icon: Rocket, color: '#10B981' },
];

const whyUs = [
  "On-time delivery, every single time",
  "Transparent pricing — koi hidden fees nahi",
  "Dedicated project manager assigned",
  "Post-launch support included",
  "Agile development with weekly updates",
  "Free consultation & detailed estimation",
  "Pakistan-based team, global standards",
  "NDA & IP ownership guaranteed",
];

const heroSlides = [
  {
    tag: 'Web Development',
    line1: 'Websites That',
    line2: 'Turn Visitors Into',
    line3: 'Paying Clients',
    desc: 'Fast modern web applications crafted to elevate your brand and drive real business growth',
    image: '/images/hero/web-dev.jpg',
    accent: '#00D4FF',
  },
  {
    tag: 'Mobile App Development',
    line1: 'Launch Your App',
    line2: 'Delight Every User',
    line3: 'Win The Market',
    desc: 'Sleek iOS and Android apps built for seamless speed reliability and lasting engagement',
    image: '/images/hero/mobile-app.jpg',
    accent: '#3B5BFF',
  },
  {
    tag: 'Custom Software Development',
    line1: 'Smart Software',
    line2: 'Built Around Your',
    line3: 'Exact Workflow',
    desc: 'Custom enterprise and SaaS platforms engineered to eliminate manual work and scale operations',
    image: '/images/hero/custom-software.jpg',
    accent: '#00D4FF',
  },
  {
    tag: 'AI & Automation',
    line1: 'Work Smarter',
    line2: 'Automate Tasks',
    line3: 'With Custom AI',
    desc: 'Intelligent chatbots and automated workflows that save your team hours every single day',
    image: '/images/hero/ai-automation.jpg',
    accent: '#3B5BFF',
  },
  {
    tag: 'UI/UX Design',
    line1: 'Design That Speaks',
    line2: 'Interfaces Users',
    line3: 'Love To Click',
    desc: 'Intuitive high converting product designs and modern experiences that make your brand shine',
    image: '/images/hero/ui-ux.jpg',
    accent: '#00D4FF',
  },
  {
    tag: 'Digital Marketing',
    line1: 'Get Seen First',
    line2: 'Grow Your Brand',
    line3: 'Multiply Your ROI',
    desc: 'Result driven SEO paid campaigns and growth strategies built to bring qualified leads daily',
    image: '/images/hero/digital-marketing.jpg',
    accent: '#3B5BFF',
  },
];

export default function HomeClient() {
  const { services } = contentData;
  const heroRef = useRef<HTMLElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[activeSlide];

  return (
    <>
      {/* ═══════════════ HERO ═══════════════ */}
      <section ref={heroRef} className="mesh-bg noise" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '90px', paddingBottom: '60px', position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg, #07142e 0%, #0d234d 50%, #0a1b3d 100%)' }}>
        {/* Grid */}
        <div className="grid-bg" style={{ position: 'absolute', inset: 0 }} />

        {/* Animated orbs */}
        <motion.div style={{ position: 'absolute', top: '12%', left: '4%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(59,91,255,0.14) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(60px)', y: heroY }} />
        <motion.div style={{ position: 'absolute', bottom: '10%', right: '4%', width: '420px', height: '420px', background: 'radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(60px)', y: heroY }} />

        <motion.div className="container" style={{ position: 'relative', zIndex: 1, width: '100%', y: heroY, opacity: heroOpacity }}>
          <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }}>

            {/* LEFT SIDE — Text & Controls */}
            <div style={{ textAlign: 'left' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45 }}
                >
                  <h1 style={{ fontSize: 'clamp(34px, 4.2vw, 56px)', fontWeight: 900, color: 'white', lineHeight: '1.1', letterSpacing: '-1.5px', marginBottom: '20px' }}>
                    {currentSlide.line1}<br />
                    <span style={{
                      background: 'linear-gradient(135deg, #4D7CFF 0%, #00D4FF 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}>{currentSlide.line2}</span><br />
                    {currentSlide.line3}
                  </h1>

                  <p style={{ fontSize: 'clamp(15px, 1.7vw, 18px)', color: 'rgba(255,255,255,0.75)', maxWidth: '500px', marginBottom: '32px', lineHeight: '1.7' }}>
                    {currentSlide.desc}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* CTAs */}
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '28px' }}>
                <Link href="/contact" className="hero-btn-primary">
                  Start a Project <ArrowRight size={17} className="hero-btn-arrow" />
                </Link>
                <Link href="/services" className="hero-btn-secondary">
                  Our Services
                </Link>
              </div>

              {/* Clean Slide Dots */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.tag}
                    onClick={() => setActiveSlide(idx)}
                    aria-label={slide.tag}
                    title={slide.tag}
                    style={{
                      width: activeSlide === idx ? '28px' : '9px',
                      height: '9px',
                      borderRadius: '10px',
                      border: 'none',
                      cursor: 'pointer',
                      background: activeSlide === idx ? currentSlide.accent : 'rgba(255,255,255,0.28)',
                      transition: 'all 0.3s ease',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* RIGHT SIDE — Clean Uniform Image Card */}
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', inset: '-20px', background: `radial-gradient(circle, ${currentSlide.accent}28 0%, transparent 70%)`, borderRadius: '28px', filter: 'blur(32px)', transition: 'background 0.5s ease' }} />
              <div className="hero-image-box" style={{ position: 'relative', borderRadius: '22px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.16)', boxShadow: '0 24px 64px rgba(0,0,0,0.48)', width: '100%', aspectRatio: '16 / 10', background: '#0b1630' }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentSlide.image}
                    src={currentSlide.image}
                    alt={currentSlide.tag}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55 }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                  />
                </AnimatePresence>
              </div>
            </div>

          </div>
        </motion.div>

        <style>{`
          .hero-btn-primary {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 14px 28px;
            border-radius: 50px;
            background: #e2e8f0;
            color: #0f172a;
            font-weight: 700;
            font-size: 15px;
            text-decoration: none;
            border: 1.5px solid transparent;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
            transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          }
          .hero-btn-primary:hover {
            background: linear-gradient(135deg, #3B5BFF 0%, #00D4FF 100%);
            color: #ffffff;
            transform: translateY(-3px) scale(1.03);
            box-shadow: 0 12px 32px rgba(0, 212, 255, 0.4), 0 4px 16px rgba(59, 91, 255, 0.45);
          }
          .hero-btn-arrow {
            transition: transform 0.3s ease;
          }
          .hero-btn-primary:hover .hero-btn-arrow {
            transform: translateX(4px);
          }
          .hero-btn-secondary {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 14px 28px;
            border-radius: 50px;
            background: rgba(255, 255, 255, 0.06);
            border: 1.5px solid rgba(255, 255, 255, 0.25);
            color: #ffffff;
            font-weight: 600;
            font-size: 15px;
            text-decoration: none;
            transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          }
          .hero-btn-secondary:hover {
            background: linear-gradient(135deg, #3B5BFF 0%, #00D4FF 100%);
            border-color: #00D4FF;
            color: #ffffff;
            transform: translateY(-3px) scale(1.03);
            box-shadow: 0 12px 32px rgba(0, 212, 255, 0.35), 0 4px 16px rgba(59, 91, 255, 0.4);
          }
          @media (max-width: 900px) {
            .hero-grid {
              grid-template-columns: 1fr !important;
              gap: 32px !important;
            }
          }
        `}</style>
      </section>

      {/* ═══════════════ SERVICES ═══════════════ */}
      <section className="section" style={{ background: 'var(--bg)', padding: '100px 0' }}>
        <div className="container">

          {/* Section Header */}
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} style={{ textAlign: 'center', marginBottom: '80px' }}>
            <motion.div variants={fadeUp} style={{ marginBottom: '16px' }}>
              <span className="badge badge-blue">What We Do</span>
            </motion.div>
            <motion.h2 variants={fadeUp} style={{ fontSize: 'clamp(32px, 5vw, 54px)', fontWeight: 900, color: 'var(--fg)', letterSpacing: '-2px', marginBottom: '16px' }}>
              Services Built for <span className="gradient-text">Real Results</span>
            </motion.h2>
            <motion.p variants={fadeUp} style={{ color: 'var(--muted)', fontSize: '17px', maxWidth: '480px', margin: '0 auto' }}>
              End-to-end digital solutions crafted by experts who understand your business.
            </motion.p>
          </motion.div>

          {/* Alternating Service Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
            {services.map((service, i) => {
              const Icon = iconMap[service.icon] || Code2;
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '60px',
                    alignItems: 'center',
                  }}
                  className="service-row"
                >
                  {/* TEXT SIDE */}
                  <div style={{ order: isEven ? 1 : 2 }}>
                    {/* Number + badge */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                      <span style={{
                        fontSize: '12px', fontWeight: 800, letterSpacing: '2px',
                        color: service.color, textTransform: 'uppercase',
                        background: `${service.color}18`,
                        border: `1px solid ${service.color}30`,
                        padding: '4px 12px', borderRadius: '50px',
                      }}>
                        0{i + 1}
                      </span>
                      <div style={{ height: '1px', flex: 1, background: `linear-gradient(90deg, ${service.color}40, transparent)` }} />
                    </div>

                    {/* Icon + Title */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                      <div style={{
                        width: '52px', height: '52px', borderRadius: '14px',
                        background: service.gradient,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: `0 8px 24px ${service.color}30`,
                      }}>
                        <Icon size={26} color="white" />
                      </div>
                      <h3 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 900, color: 'var(--fg)', letterSpacing: '-0.5px', lineHeight: 1.2 }}>
                        {service.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p style={{ color: 'var(--muted)', fontSize: '16px', lineHeight: '1.8', marginBottom: '24px' }}>
                      {service.shortDesc}
                    </p>

                    {/* Features list */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '28px' }}>
                      {service.features.slice(0, 4).map((f: string) => (
                        <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: service.color, flexShrink: 0 }} />
                          <span style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 500 }}>{f}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '28px' }}>
                      {service.technologies.slice(0, 5).map((t: string) => (
                        <span key={t} style={{
                          background: `${service.color}12`, color: service.color,
                          border: `1px solid ${service.color}25`,
                          fontSize: '11px', padding: '4px 12px',
                          borderRadius: '20px', fontWeight: 600,
                        }}>{t}</span>
                      ))}
                    </div>

                    {/* Price + CTA */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                      <div>
                        <div style={{ fontSize: '11px', color: 'var(--muted)', fontWeight: 500, marginBottom: '2px' }}>Starting from</div>
                        <div style={{ fontSize: '20px', fontWeight: 900, color: service.color }}>{service.startingPrice}</div>
                      </div>
                      <Link href={`/services/${service.id}`} style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        padding: '12px 24px', borderRadius: '50px', textDecoration: 'none',
                        background: service.gradient, color: 'white',
                        fontWeight: 700, fontSize: '14px',
                        boxShadow: `0 4px 20px ${service.color}35`,
                        transition: 'all 0.3s ease',
                      }}>
                        Learn More <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>

                  {/* IMAGE SIDE */}
                  <div style={{ order: isEven ? 2 : 1, position: 'relative' }}>
                    {/* Glow */}
                    <div style={{
                      position: 'absolute', inset: '-20px',
                      background: `radial-gradient(circle, ${service.color}20 0%, transparent 70%)`,
                      borderRadius: '32px', filter: 'blur(30px)',
                    }} />
                    {/* Image box */}
                    <div style={{
                      position: 'relative',
                      borderRadius: '24px', overflow: 'hidden',
                      border: `1px solid ${service.color}25`,
                      boxShadow: `0 24px 60px rgba(0,0,0,0.4), 0 0 0 1px ${service.color}15`,
                      aspectRatio: '4/3',
                    }}>
                      {/* Gradient overlay */}
                      <div style={{
                        position: 'absolute', inset: 0, zIndex: 1,
                        background: `linear-gradient(135deg, ${service.color}30 0%, transparent 60%)`,
                      }} />
                      {/* Background image */}
                      <div style={{
                        width: '100%', height: '100%',
                        background: service.gradient,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        position: 'relative',
                      }}>
                        {/* Dot grid */}
                        <div style={{
                          position: 'absolute', inset: 0,
                          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
                          backgroundSize: '28px 28px',
                        }} />
                        {/* Big icon */}
                        <motion.div
                          animate={{ y: [0, -12, 0] }}
                          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                          style={{ position: 'relative', zIndex: 2 }}
                        >
                          <div style={{
                            width: '120px', height: '120px', borderRadius: '28px',
                            background: 'rgba(255,255,255,0.12)',
                            border: '1px solid rgba(255,255,255,0.25)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            backdropFilter: 'blur(10px)',
                          }}>
                            <Icon size={60} color="white" style={{ filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.3))' }} />
                          </div>
                        </motion.div>
                        {/* Corner label */}
                        <div style={{
                          position: 'absolute', bottom: '20px', right: '20px', zIndex: 2,
                          background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '12px', padding: '8px 14px',
                          color: 'white', fontSize: '12px', fontWeight: 700,
                        }}>
                          {service.startingPrice}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* View All CTA */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} style={{ textAlign: 'center', marginTop: '72px' }}>
            <Link href="/services" className="btn-outline">
              View All Services <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .service-row {
              grid-template-columns: 1fr !important;
              gap: 32px !important;
            }
            .service-row > div {
              order: unset !important;
            }
          }
        `}</style>
      </section>

      {/* ═══════════════ WHY US ═══════════════ */}
      <section className="section" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '60px', alignItems: 'center' }}>
            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <motion.div variants={fadeUp} style={{ marginBottom: '16px' }}>
                <span className="badge badge-green">Why Choose Us</span>
              </motion.div>
              <motion.h2 variants={fadeUp} style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 900, color: 'var(--fg)', letterSpacing: '-1.5px', marginBottom: '20px' }}>
                We&apos;re Different.<br /><span className="gradient-text">Here&apos;s How.</span>
              </motion.h2>
              <motion.p variants={fadeUp} style={{ color: 'var(--muted)', fontSize: '16px', lineHeight: '1.8', marginBottom: '32px' }}>
                We&apos;ve worked with enough clients to know what frustrates them about agencies: missed deadlines, poor communication, inflated invoices. We built SoftExpertCode to be the opposite of that.
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link href="/contact" className="btn-primary" style={{ display: 'inline-flex' }}>
                  Work With Us <ArrowRight size={16} />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {whyUs.map((item, i) => (
                <motion.div key={i} variants={fadeUp} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '14px', borderRadius: '12px', background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
                  <CheckCircle2 size={16} color="#10B981" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: '1.5', fontWeight: 500 }}>{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════ REVIEWS ═══════════════ */}
      <ReviewsSection />

      {/* ═══════════════ CTA ═══════════════ */}
      <section className="mesh-bg noise" style={{ padding: '100px 0', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '700px', height: '700px', background: 'radial-gradient(circle, rgba(59,91,255,0.12) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(60px)' }} />
        <motion.div className="container" style={{ position: 'relative', zIndex: 1 }} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <motion.div variants={fadeUp} style={{ marginBottom: '20px' }}>
            <span className="badge badge-orange">Let&apos;s Talk</span>
          </motion.div>
          <motion.h2 variants={fadeUp} style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 900, color: 'white', letterSpacing: '-2px', marginBottom: '20px', lineHeight: '1.05' }}>
            Ready to Build<br /><span className="gradient-text">Something Great?</span>
          </motion.h2>
          <motion.p variants={fadeUp} style={{ color: 'rgba(255,255,255,0.55)', fontSize: '18px', maxWidth: '480px', margin: '0 auto 44px', lineHeight: '1.7' }}>
            Free consultation, no pressure. Tell us about your project and we&apos;ll give you an honest assessment and quote.
          </motion.p>
          <motion.div variants={fadeUp} style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary">
              Get Free Consultation <ArrowRight size={18} />
            </Link>
            <a href="https://wa.me/923154863847?text=Hi SoftExpertCode! I'd like to discuss a project." target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', borderRadius: '50px', background: 'rgba(37,211,102,0.12)', border: '1.5px solid rgba(37,211,102,0.3)', color: '#25D366', textDecoration: 'none', fontWeight: 700, fontSize: '15px' }}>
              WhatsApp Us
            </a>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
