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
    line1: 'Build Fast Websites.',
    line2: 'Scale Your Business.',
    line3: 'Launch With Experts.',
    desc: 'Custom Next.js, React, and full-stack web applications designed to convert visitors into loyal customers.',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=900&q=80',
    accent: '#00D4FF',
  },
  {
    tag: 'Mobile App Development',
    line1: 'Your App Idea.',
    line2: 'Built For iOS & Android.',
    line3: 'Loved By Users.',
    desc: 'High-performance React Native & Flutter mobile apps with smooth UI, real-time features, and reliable speed.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&q=80',
    accent: '#10B981',
  },
  {
    tag: 'Custom Software Development',
    line1: 'Tailored Software.',
    line2: 'Built For Your Workflow.',
    line3: 'Zero Compromises.',
    desc: 'Custom ERP, CRM, SaaS platforms, and enterprise tools engineered specifically around your business goals.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=80',
    accent: '#3B5BFF',
  },
  {
    tag: 'AI & Automation',
    line1: 'Automate Your Work.',
    line2: 'Save Hours Daily.',
    line3: 'Scale With Smart AI.',
    desc: 'Custom AI chatbots, workflow automation, and intelligent assistants that work 24/7 for your business.',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=900&q=80',
    accent: '#FFB347',
  },
  {
    tag: 'UI/UX Design',
    line1: 'Modern Interfaces.',
    line2: 'Crafted For Humans.',
    line3: 'Built To Convert.',
    desc: 'Clean, intuitive Figma prototypes and design systems that make every click effortless and engaging.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900&q=80',
    accent: '#EC4899',
  },
  {
    tag: 'Digital Marketing',
    line1: 'Reach More Clients.',
    line2: 'Grow Your Brand.',
    line3: 'Maximize Your ROI.',
    desc: 'Data-driven SEO, Google & Meta Ads, and growth strategies that bring real leads and measurable revenue.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80',
    accent: '#00D4FF',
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
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[activeSlide];

  return (
    <>
      {/* ═══════════════ HERO ═══════════════ */}
      <section ref={heroRef} className="mesh-bg noise" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '84px', paddingBottom: '48px', position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg, #07142e 0%, #0d234d 50%, #0a1b3d 100%)' }}>
        {/* Grid */}
        <div className="grid-bg" style={{ position: 'absolute', inset: 0 }} />

        {/* Animated orbs */}
        <motion.div style={{ position: 'absolute', top: '12%', left: '4%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(59,91,255,0.14) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(60px)', y: heroY }} />
        <motion.div style={{ position: 'absolute', bottom: '10%', right: '4%', width: '420px', height: '420px', background: 'radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(60px)', y: heroY }} />

        <motion.div className="container" style={{ position: 'relative', zIndex: 1, width: '100%', y: heroY, opacity: heroOpacity }}>
          <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: '48px', alignItems: 'center' }}>

            {/* LEFT SIDE — Text & Controls */}
            <div style={{ textAlign: 'left' }}>
              {/* Badge */}
              <div style={{ marginBottom: '22px' }}>
                <span className="badge badge-blue" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: 'rgba(255,255,255,0.9)', padding: '7px 16px', borderRadius: '50px', fontSize: '12px', fontWeight: 600 }}>
                  <span style={{ color: '#00D4FF', fontWeight: 800, marginRight: '6px' }}>PK</span>
                  Pakistan&apos;s Premier Software House • {currentSlide.tag}
                </span>
              </div>

              {/* Dynamic 3-Line Headline */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                >
                  <h1 style={{ fontSize: 'clamp(34px, 4.6vw, 60px)', fontWeight: 900, color: 'white', lineHeight: '1.08', letterSpacing: '-2px', marginBottom: '20px' }}>
                    {currentSlide.line1}<br />
                    <span style={{ color: currentSlide.accent }}>{currentSlide.line2}</span><br />
                    {currentSlide.line3}
                  </h1>

                  <p style={{ fontSize: 'clamp(15px, 1.8vw, 18px)', color: 'rgba(255,255,255,0.72)', maxWidth: '520px', marginBottom: '30px', lineHeight: '1.7' }}>
                    {currentSlide.desc}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* CTAs */}
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '34px' }}>
                <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', borderRadius: '50px', background: '#e2e8f0', color: '#0f172a', fontWeight: 700, fontSize: '15px', textDecoration: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.25)', transition: 'transform 0.2s' }}>
                  Start a Project <ArrowRight size={17} />
                </Link>
                <Link href="/services" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', borderRadius: '50px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.25)', color: 'white', fontWeight: 600, fontSize: '15px', textDecoration: 'none', transition: 'background 0.2s' }}>
                  Our Services
                </Link>
              </div>

              {/* 6 Service Switcher Pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.tag}
                    onClick={() => setActiveSlide(idx)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '50px',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: activeSlide === idx ? `1px solid ${slide.accent}` : '1px solid rgba(255,255,255,0.12)',
                      background: activeSlide === idx ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.03)',
                      color: activeSlide === idx ? 'white' : 'rgba(255,255,255,0.55)',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    0{idx + 1} · {slide.tag}
                  </button>
                ))}
              </div>

              {/* Compact Stats */}
              <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', paddingTop: '18px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                {stats.map(({ label, value }) => (
                  <div key={label}>
                    <div style={{ fontSize: '24px', fontWeight: 900, color: 'white', lineHeight: 1 }}>{value}</div>
                    <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginTop: '4px', fontWeight: 500 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT SIDE — Dynamic Image Card */}
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', inset: '-24px', background: `radial-gradient(circle, ${currentSlide.accent}30 0%, transparent 70%)`, borderRadius: '32px', filter: 'blur(36px)', transition: 'background 0.5s ease' }} />
              <div style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.18)', boxShadow: '0 28px 70px rgba(0,0,0,0.5)', aspectRatio: '16/11', background: '#0b1630' }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentSlide.image}
                    src={currentSlide.image}
                    alt={currentSlide.tag}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </AnimatePresence>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,20,46,0.12) 0%, rgba(7,20,46,0.55) 100%)', pointerEvents: 'none' }} />

                {/* Bottom overlay label */}
                <div style={{ position: 'absolute', bottom: '18px', left: '18px', right: '18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                  <div style={{ background: 'rgba(7,20,46,0.82)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.16)', borderRadius: '14px', padding: '10px 16px' }}>
                    <div style={{ fontSize: '11px', color: currentSlide.accent, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Featured Service 0{activeSlide + 1}/06</div>
                    <div style={{ fontSize: '15px', color: 'white', fontWeight: 800 }}>{currentSlide.tag}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {heroSlides.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        style={{
                          width: activeSlide === idx ? '22px' : '8px',
                          height: '8px',
                          borderRadius: '10px',
                          border: 'none',
                          cursor: 'pointer',
                          background: activeSlide === idx ? currentSlide.accent : 'rgba(255,255,255,0.35)',
                          transition: 'all 0.25s ease',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        <style>{`
          @media (max-width: 900px) {
            .hero-grid {
              grid-template-columns: 1fr !important;
              gap: 36px !important;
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
