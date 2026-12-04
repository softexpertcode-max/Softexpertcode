'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Code2, Bot, ShieldCheck, TrendingUp, Share2, Rocket, Star, Users, Briefcase, CheckCircle2, ChevronDown, Lightbulb, Award, GitBranch, Smartphone, Palette, Layers, ShoppingBag, Utensils, Building2, HeartPulse, GraduationCap, Cpu, Pause, Play } from 'lucide-react';
import contentData from '@/data/content.json';
import { projectCategories } from '@/data/projects';
import { ReviewsSection } from '@/components/sections/ReviewsSection';

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string; style?: React.CSSProperties }>> = {
  Code2, Bot, ShieldCheck, TrendingUp, Share2, Rocket, CheckCircle2,
};

const offerIconMap: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  'web-development': Code2,
  'mobile-app': Smartphone,
  'custom-software': Layers,
  'ai-automation': Bot,
  'ui-ux-design': Palette,
  'digital-marketing': TrendingUp,
  'qa-testing': CheckCircle2,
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

const partnerPillars = [
  {
    title: 'Our Vision',
    desc: 'We aim to be a trusted software agency providing custom solutions with advanced technologies.',
    icon: Lightbulb,
  },
  {
    title: 'Our Mission',
    desc: 'We develop custom software solutions through expertise, strategy and the values that define a great software agency.',
    icon: Award,
  },
  {
    title: 'Our Approach',
    desc: 'Your satisfaction drives our process with customized solutions, ensuring every project aligns perfectly.',
    icon: GitBranch,
  },
];

const teamMembers = [
  {
    role: 'Men',
    ring: '#4361EE',
    bg: 'linear-gradient(135deg, #1b2a6b, #4361EE)',
    type: 'man',
  },
  {
    role: 'Women',
    ring: '#FFB347',
    bg: 'linear-gradient(135deg, #1b2a6b, #00A8CC)',
    type: 'woman',
  },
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

const masteryIconMap: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; color?: string }>> = {
  ecommerce: ShoppingBag,
  restaurant: Utensils,
  'real-estate': Building2,
  healthcare: HeartPulse,
  education: GraduationCap,
  'saas-fintech': Cpu,
};

export default function HomeClient() {
  const { services } = contentData;
  const heroRef = useRef<HTMLElement>(null);
  const masteryTrackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isCarouselPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = setInterval(() => {
      const track = masteryTrackRef.current;
      if (!track) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 16;
      if (atEnd) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: 320, behavior: 'smooth' });
      }
    }, 3600);
    return () => clearInterval(timer);
  }, [isCarouselPaused]);

  const scrollMastery = (dir: -1 | 1) => {
    const track = masteryTrackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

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

      {/* ═══════════════ STATS & WHY PARTNER WITH US ═══════════════ */}
      <section
        id="why-partner"
        style={{
          position: 'relative',
          padding: '84px 0 96px',
          background:
            'radial-gradient(circle at 12% 65%, rgba(67, 97, 238, 0.2) 0%, transparent 45%), radial-gradient(circle at 85% 25%, rgba(77, 217, 229, 0.1) 0%, transparent 40%), var(--bg)',
          overflow: 'hidden',
        }}
      >
        <div className="container">
          {/* Top Stats & Team Bar */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="partner-stats-bar"
          >
            <div className="partner-stats-group">
              <div className="partner-stat-item">
                <span className="partner-stat-label">Years of Experience</span>
                <span className="partner-stat-value">3+</span>
              </div>
              <div className="partner-stat-item">
                <span className="partner-stat-label">Projects Delivered</span>
                <span className="partner-stat-value">100+</span>
              </div>
              <div className="partner-stat-item">
                <span className="partner-stat-label">Happy Clients</span>
                <span className="partner-stat-value">100%</span>
              </div>
            </div>

            <div className="partner-team-wrap">
              <span className="partner-team-title">OUR TEAM</span>
              <div className="partner-team-avatars">
                {teamMembers.map((member, idx) => (
                  <motion.div
                    key={member.role}
                    whileHover={{ y: -6, scale: 1.12 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                    className="partner-avatar"
                    title={member.role}
                    style={{
                      background: member.bg,
                      borderColor: member.ring,
                      zIndex: idx + 1,
                    }}
                  >
                    {member.type === 'man' ? (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Male team member">
                        <circle cx="12" cy="8" r="4" fill="#ffffff" />
                        <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" fill="#ffffff" />
                      </svg>
                    ) : (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Female team member">
                        <path d="M7.5 9.5C7.5 6.4 9.5 4.2 12 4.2s4.5 2.2 4.5 5.3v2.2c0 .6-.4 1-.9 1h-7.2c-.5 0-.9-.4-.9-1V9.5z" fill="#FFB347" opacity="0.9" />
                        <circle cx="12" cy="8.5" r="3.6" fill="#ffffff" />
                        <path d="M5.5 20c.3-3.4 3-5.8 6.5-5.8s6.2 2.4 6.5 5.8" fill="#ffffff" />
                      </svg>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Two-Column Why Partner With Us */}
          <div className="partner-two-col">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="partner-left"
            >
              <span className="partner-eyebrow">WHY PARTNER WITH US?</span>
              <h2 className="partner-title">
                Best Software
                <br />
                Developers Team
              </h2>
              <p className="partner-desc">
                Choose SoftExpert Code for high-quality, creative &amp; effective software services.
                We have a passionate team of web &amp; mobile app developers, AI &amp; automation
                engineers, UI/UX designers &amp; digital marketers that drive professional results.
              </p>
              <div className="partner-btn-row">
                <Link href="/about" className="partner-btn-primary">
                  Learn More
                </Link>
                <Link href="/contact" className="partner-btn-outline">
                  Contact Us
                </Link>
              </div>
            </motion.div>

            <div className="partner-right">
              {partnerPillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, x: 40, scale: 0.97 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ x: -6, y: -3 }}
                    className="partner-pillar-card"
                  >
                    <div className="partner-pillar-icon">
                      <Icon size={26} color="#ffffff" />
                    </div>
                    <div>
                      <h3 className="partner-pillar-title">{pillar.title}</h3>
                      <p className="partner-pillar-desc">{pillar.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        <style>{`
          .partner-stats-bar {
            background: rgba(255, 255, 255, 0.04);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            padding: 28px 36px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 32px;
            flex-wrap: wrap;
            margin-bottom: 60px;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.28);
          }
          .partner-stats-group {
            display: flex;
            align-items: center;
            gap: 48px;
            flex-wrap: wrap;
          }
          .partner-stat-item {
            display: flex;
            flex-direction: column;
            gap: 4px;
          }
          .partner-stat-label {
            font-size: 13px;
            color: rgba(255, 255, 255, 0.7);
            font-weight: 500;
          }
          .partner-stat-value {
            font-size: clamp(28px, 3vw, 38px);
            font-weight: 900;
            color: #ffffff;
            letter-spacing: -1px;
            line-height: 1.1;
          }
          .partner-team-wrap {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
          }
          .partner-team-title {
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 1.3px;
            color: #4DD9E5;
            text-transform: uppercase;
          }
          .partner-team-avatars {
            display: flex;
            align-items: center;
          }
          .partner-avatar {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            background: linear-gradient(135deg, #152060, #4361EE);
            border: 2.5px solid #4DD9E5;
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            font-weight: 800;
            margin-left: -10px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
            cursor: default;
          }
          .partner-avatar:first-child {
            margin-left: 0;
          }
          .partner-two-col {
            display: grid;
            grid-template-columns: 1fr 1.15fr;
            gap: 56px;
            align-items: center;
          }
          .partner-eyebrow {
            display: inline-block;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 1.4px;
            text-transform: uppercase;
            color: #4DD9E5;
            margin-bottom: 12px;
          }
          .partner-title {
            font-size: clamp(30px, 4vw, 44px);
            font-weight: 900;
            color: #ffffff;
            line-height: 1.15;
            letter-spacing: -1px;
            margin-bottom: 18px;
          }
          .partner-desc {
            font-size: 15px;
            color: rgba(255, 255, 255, 0.72);
            line-height: 1.75;
            max-width: 480px;
            margin-bottom: 30px;
          }
          .partner-btn-row {
            display: flex;
            align-items: center;
            gap: 14px;
            flex-wrap: wrap;
          }
          .partner-btn-primary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 13px 32px;
            border-radius: 100px;
            background: linear-gradient(135deg, #4361EE 0%, #4DD9E5 100%);
            color: #ffffff;
            font-size: 14px;
            font-weight: 700;
            text-decoration: none;
            box-shadow: 0 8px 24px rgba(67, 97, 238, 0.4);
            transition: transform 0.25s ease, box-shadow 0.25s ease;
          }
          .partner-btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 30px rgba(77, 217, 229, 0.45);
          }
          .partner-btn-outline {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 12px 30px;
            border-radius: 100px;
            background: transparent;
            border: 1.5px solid rgba(77, 217, 229, 0.55);
            color: #ffffff;
            font-size: 14px;
            font-weight: 600;
            text-decoration: none;
            transition: background-color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
          }
          .partner-btn-outline:hover {
            background: rgba(67, 97, 238, 0.2);
            border-color: #FFB347;
            transform: translateY(-2px);
          }
          .partner-right {
            display: flex;
            flex-direction: column;
            gap: 18px;
          }
          .partner-pillar-card {
            display: flex;
            align-items: center;
            gap: 20px;
            padding: 24px 28px;
            border-radius: 16px;
            background: linear-gradient(135deg, #4361EE 0%, #2743C7 55%, #00A8CC 100%);
            color: #ffffff;
            box-shadow: 0 12px 32px rgba(67, 97, 238, 0.28);
            border: 1px solid rgba(77, 217, 229, 0.35);
            transition: box-shadow 0.3s ease, border-color 0.3s ease;
          }
          .partner-pillar-card:hover {
            box-shadow: 0 18px 42px rgba(77, 217, 229, 0.32);
            border-color: #FFB347;
          }
          .partner-pillar-icon {
            width: 54px;
            height: 54px;
            border-radius: 14px;
            background: rgba(255, 255, 255, 0.16);
            border: 1px solid rgba(255, 179, 71, 0.45);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          }
          .partner-pillar-title {
            font-size: 18px;
            font-weight: 800;
            margin-bottom: 6px;
            color: #ffffff;
          }
          .partner-pillar-desc {
            font-size: 14px;
            line-height: 1.55;
            color: rgba(255, 255, 255, 0.92);
          }
          @media (max-width: 900px) {
            .partner-stats-bar {
              padding: 24px 20px;
              justify-content: center;
              text-align: center;
            }
            .partner-stats-group {
              justify-content: center;
              gap: 28px;
            }
            .partner-two-col {
              grid-template-columns: 1fr;
              gap: 40px;
            }
            .partner-left {
              text-align: center;
            }
            .partner-desc {
              margin: 0 auto 28px;
            }
            .partner-btn-row {
              justify-content: center;
            }
          }
        `}</style>
      </section>

      {/* ═══════════════ WHAT WE OFFER (3-COLUMN GRID) ═══════════════ */}
      <section
        id="what-we-offer"
        style={{
          position: 'relative',
          padding: '88px 0 96px',
          background:
            'radial-gradient(circle at 50% 18%, rgba(67, 97, 238, 0.2) 0%, rgba(77, 217, 229, 0.08) 28%, transparent 55%), var(--bg)',
          overflow: 'hidden',
        }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ textAlign: 'center', marginBottom: '64px' }}
          >
            <span className="offer-eyebrow">WHAT WE OFFER</span>
            <h2 className="offer-heading">
              Breaking The Barriers With
              <br />
              Latest Tech Solutions
            </h2>
          </motion.div>

          <div className="offer-grid">
            {services.map((service, idx) => {
              const OfferIcon = offerIconMap[service.id] || Code2;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="offer-item"
                >
                  <div className="offer-icon-wrap">
                    <OfferIcon size={40} strokeWidth={1.4} className="offer-icon-svg" />
                  </div>
                  <div className="offer-body">
                    <h3 className="offer-item-title">{service.title}</h3>
                    <p className="offer-item-desc">{service.shortDesc}</p>
                    <Link href={`/services/${service.id}`} className="offer-discover-link">
                      <span>Discover now</span>
                      <ArrowRight size={15} className="offer-discover-arrow" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <style>{`
          .offer-eyebrow {
            display: inline-block;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            color: #4DD9E5;
            margin-bottom: 12px;
          }
          .offer-heading {
            font-size: clamp(28px, 4vw, 44px);
            font-weight: 900;
            color: #ffffff;
            line-height: 1.18;
            letter-spacing: -1px;
          }
          .offer-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 44px 36px;
          }
          .offer-item {
            display: flex;
            align-items: flex-start;
            gap: 18px;
            padding: 16px;
            border-radius: 16px;
            border: 1px solid transparent;
            transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                        background-color 0.3s ease,
                        border-color 0.3s ease;
          }
          .offer-item:hover {
            transform: translateY(-6px);
            background: rgba(67, 97, 238, 0.08);
            border-color: rgba(77, 217, 229, 0.25);
          }
          .offer-icon-wrap {
            color: rgba(255, 255, 255, 0.85);
            flex-shrink: 0;
            padding-top: 2px;
            transition: transform 0.3s ease, color 0.3s ease;
          }
          .offer-item:hover .offer-icon-wrap {
            color: #4DD9E5;
            transform: scale(1.1) rotate(-4deg);
          }
          .offer-item-title {
            font-size: 18px;
            font-weight: 700;
            color: #ffffff;
            margin-bottom: 8px;
            line-height: 1.3;
          }
          .offer-item-desc {
            font-size: 14px;
            color: rgba(255, 255, 255, 0.68);
            line-height: 1.6;
            margin-bottom: 12px;
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .offer-discover-link {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-size: 14px;
            font-weight: 600;
            color: #4DD9E5;
            text-decoration: none;
            transition: color 0.25s ease, gap 0.25s ease;
          }
          .offer-discover-arrow {
            transition: transform 0.25s ease;
          }
          .offer-discover-link:hover {
            color: #FFB347;
            gap: 10px;
          }
          .offer-discover-link:hover .offer-discover-arrow {
            transform: translateX(4px);
          }
          @media (max-width: 960px) {
            .offer-grid {
              grid-template-columns: repeat(2, 1fr);
              gap: 32px 24px;
            }
          }
          @media (max-width: 600px) {
            .offer-grid {
              grid-template-columns: 1fr;
              gap: 24px;
            }
          }
        `}</style>
      </section>

      {/* ═══════════════ WHERE WE STAND OUT ═══════════════ */}
      <section
        id="where-we-stand-out"
        style={{
          position: 'relative',
          padding: '88px 0',
          background: 'linear-gradient(135deg, #1E36A8 0%, #4361EE 52%, #00A8CC 100%)',
          overflow: 'hidden',
        }}
      >
        <div className="container">
          <div className="standout-grid">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="standout-left"
            >
              <span className="standout-eyebrow">WHERE WE STAND OUT</span>
              <h2 className="standout-heading">
                Globally Reliable Software Agency
              </h2>
              <p className="standout-desc">
                As a top-rated software agency, we develop innovative solutions due to an
                advanced technology-driven approach. We practice &amp; follow the latest
                technology trends to provide a reliable, best-suited solution to our customers.
              </p>

              <div className="standout-tech-grid">
                {['Next.js', 'React JS', 'Node.js', 'TypeScript', 'Python', 'Flutter'].map((tech, idx) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    whileHover={{ y: -3, scale: 1.03 }}
                    className="standout-tech-pill"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Right Character + Floating Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="standout-right"
            >
              <div className="standout-circle-wrap">
                <div className="standout-circle-ring">
                  <img
                    src="/images/standout-dev.jpg"
                    alt="SoftExpertCode Lead Developer"
                    className="standout-character-img"
                  />
                </div>

                {/* Floating Card 1: Projects */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="standout-float-card standout-card-projects"
                >
                  <div className="standout-card-icon" style={{ background: 'linear-gradient(135deg, #4361EE, #4DD9E5)' }}>
                    <Briefcase size={20} color="#ffffff" />
                  </div>
                  <div>
                    <div className="standout-card-num">100+</div>
                    <div className="standout-card-label">Projects</div>
                  </div>
                </motion.div>

                {/* Floating Card 2: Ratings */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3.8, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="standout-float-card standout-card-ratings"
                >
                  <div className="standout-star-wrap">
                    <Star size={28} fill="#FFB347" color="#FFB347" />
                  </div>
                  <div>
                    <div className="standout-card-num">4.9</div>
                    <div className="standout-card-label">Ratings</div>
                  </div>
                </motion.div>

                {/* Floating Card 3: Experience */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.6, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                  className="standout-float-card standout-card-exp"
                >
                  <div className="standout-card-icon" style={{ background: 'linear-gradient(135deg, #00A8CC, #4361EE)' }}>
                    <Users size={20} color="#ffffff" />
                  </div>
                  <div>
                    <div className="standout-card-title">Our Experience</div>
                    <div className="standout-card-label">3+ Years</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        <style>{`
          .standout-grid {
            display: grid;
            grid-template-columns: 1.05fr 1fr;
            gap: 48px;
            align-items: center;
          }
          .standout-eyebrow {
            display: inline-block;
            font-size: 12px;
            font-weight: 800;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            color: #FFB347;
            margin-bottom: 12px;
          }
          .standout-heading {
            font-size: clamp(30px, 4vw, 44px);
            font-weight: 900;
            color: #ffffff;
            line-height: 1.15;
            letter-spacing: -1px;
            margin-bottom: 18px;
          }
          .standout-desc {
            font-size: 15px;
            color: rgba(255, 255, 255, 0.88);
            line-height: 1.7;
            max-width: 500px;
            margin-bottom: 28px;
          }
          .standout-tech-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 12px;
            max-width: 440px;
          }
          .standout-tech-pill {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 11px 14px;
            border-radius: 8px;
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.3);
            color: #ffffff;
            font-size: 13px;
            font-weight: 600;
            text-align: center;
            cursor: default;
            transition: background-color 0.25s ease, border-color 0.25s ease;
          }
          .standout-tech-pill:hover {
            background: rgba(255, 255, 255, 0.2);
            border-color: #FFB347;
          }
          .standout-right {
            display: flex;
            justify-content: center;
            align-items: center;
          }
          .standout-circle-wrap {
            position: relative;
            width: 380px;
            max-width: 100%;
            aspect-ratio: 1 / 1;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .standout-circle-ring {
            width: 310px;
            height: 310px;
            border-radius: 50%;
            border: 14px solid rgba(255, 255, 255, 0.92);
            overflow: hidden;
            box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
            background: #2f50d8;
          }
          .standout-character-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: top center;
            display: block;
          }
          .standout-float-card {
            position: absolute;
            display: flex;
            align-items: center;
            gap: 12px;
            background: #ffffff;
            color: #0f172a;
            padding: 12px 18px;
            border-radius: 14px;
            box-shadow: 0 16px 38px rgba(15, 23, 42, 0.24);
            z-index: 3;
          }
          .standout-card-projects {
            top: 42px;
            left: -12px;
          }
          .standout-card-ratings {
            top: 16px;
            right: -8px;
          }
          .standout-card-exp {
            bottom: 22px;
            right: -6px;
          }
          .standout-card-icon {
            width: 42px;
            height: 42px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          }
          .standout-star-wrap {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .standout-card-num {
            font-size: 20px;
            font-weight: 800;
            color: #0f172a;
            line-height: 1.1;
          }
          .standout-card-title {
            font-size: 14px;
            font-weight: 700;
            color: #0f172a;
            line-height: 1.2;
          }
          .standout-card-label {
            font-size: 12px;
            color: #64748b;
            font-weight: 500;
          }
          @media (max-width: 960px) {
            .standout-grid {
              grid-template-columns: 1fr;
              text-align: center;
              gap: 52px;
            }
            .standout-desc {
              margin: 0 auto 28px;
            }
            .standout-tech-grid {
              margin: 0 auto;
            }
          }
          @media (max-width: 500px) {
            .standout-tech-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
            .standout-circle-wrap {
              width: 300px;
            }
            .standout-circle-ring {
              width: 245px;
              height: 245px;
              border-width: 10px;
            }
            .standout-float-card {
              padding: 9px 12px;
              gap: 8px;
            }
            .standout-card-projects { left: 0; top: 20px; }
            .standout-card-ratings { right: 0; top: 6px; }
            .standout-card-exp { right: 0; bottom: 8px; }
          }
        `}</style>
      </section>

      {/* ═══════════════ OUR TRUE MASTERY (CAROUSEL) ═══════════════ */}
      <section
        id="our-mastery"
        style={{
          position: 'relative',
          padding: '92px 0 96px',
          background:
            'radial-gradient(circle at 50% 18%, rgba(67, 97, 238, 0.16) 0%, rgba(77, 217, 229, 0.06) 35%, transparent 65%), #060b18',
          overflow: 'hidden',
        }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ textAlign: 'center', marginBottom: '20px' }}
          >
            <span className="mastery-eyebrow">OUR TRUE MASTERY</span>
            <h2 className="mastery-heading">
              Projects That Show Our
              <br />
              Excellence
            </h2>
          </motion.div>

          {/* Controls */}
          <div className="mastery-controls">
            <button
              type="button"
              onClick={() => setIsCarouselPaused((p) => !p)}
              aria-label={isCarouselPaused ? 'Play carousel' : 'Pause carousel'}
              className="mastery-ctrl-btn mastery-pause-btn"
              title={isCarouselPaused ? 'Play' : 'Pause'}
            >
              {isCarouselPaused ? <Play size={14} /> : <Pause size={14} />}
            </button>
            <button
              type="button"
              onClick={() => scrollMastery(-1)}
              aria-label="Previous projects"
              className="mastery-ctrl-btn"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => scrollMastery(1)}
              aria-label="Next projects"
              className="mastery-ctrl-btn"
            >
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Horizontal Scroll-Snap Carousel */}
          <div
            ref={masteryTrackRef}
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
            className="mastery-track"
          >
            {projectCategories.map((cat, idx) => {
              const Icon = masteryIconMap[cat.slug] || Code2;
              return (
                <motion.article
                  key={cat.slug}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  whileHover={{ y: -6 }}
                  className="mastery-card"
                >
                  <div className="mastery-art-wrap">
                    <div className="mastery-art-glow" />
                    <div className="mastery-art-badge">
                      <Icon size={44} strokeWidth={1.6} color="#4DD9E5" />
                    </div>
                  </div>
                  <h3 className="mastery-card-title">{cat.title}</h3>
                  <p className="mastery-card-desc">{cat.shortDesc}</p>
                  <Link href={`/projects/${cat.slug}`} className="mastery-explore-btn">
                    Explore
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>

        <style>{`
          .mastery-eyebrow {
            display: inline-block;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            color: #4DD9E5;
            margin-bottom: 10px;
          }
          .mastery-heading {
            font-size: clamp(28px, 4vw, 44px);
            font-weight: 900;
            color: #ffffff;
            line-height: 1.16;
            letter-spacing: -1px;
          }
          .mastery-controls {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 8px;
            margin-bottom: 20px;
          }
          .mastery-ctrl-btn {
            width: 38px;
            height: 34px;
            border-radius: 6px;
            border: none;
            background: linear-gradient(135deg, #4361EE, #4DD9E5);
            color: #ffffff;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: transform 0.2s ease, opacity 0.2s ease;
          }
          .mastery-ctrl-btn:hover {
            transform: translateY(-2px);
          }
          .mastery-pause-btn {
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(77, 217, 229, 0.35);
            color: #4DD9E5;
          }
          .mastery-track {
            display: flex;
            gap: 20px;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            padding: 8px 4px 18px;
            scrollbar-width: none;
          }
          .mastery-track::-webkit-scrollbar {
            display: none;
          }
          .mastery-card {
            flex: 0 0 290px;
            scroll-snap-align: start;
            background: radial-gradient(circle at 50% 25%, rgba(67, 97, 238, 0.2) 0%, rgba(11, 22, 51, 0.92) 70%);
            border: 1px solid rgba(77, 217, 229, 0.2);
            border-radius: 16px;
            padding: 32px 24px 28px;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            transition: border-color 0.3s ease, box-shadow 0.3s ease;
          }
          .mastery-card:hover {
            border-color: #4DD9E5;
            box-shadow: 0 18px 44px rgba(67, 97, 238, 0.26);
          }
          .mastery-art-wrap {
            position: relative;
            width: 120px;
            height: 110px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 20px;
          }
          .mastery-art-glow {
            position: absolute;
            inset: 10px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(77, 217, 229, 0.25) 0%, rgba(67, 97, 238, 0.1) 60%, transparent 100%);
            filter: blur(8px);
          }
          .mastery-art-badge {
            position: relative;
            width: 84px;
            height: 84px;
            border-radius: 22px;
            background: rgba(21, 32, 96, 0.72);
            border: 1.5px solid rgba(77, 217, 229, 0.45);
            box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.3s ease, border-color 0.3s ease;
          }
          .mastery-card:hover .mastery-art-badge {
            transform: scale(1.08) rotate(-3deg);
            border-color: #FFB347;
          }
          .mastery-card-title {
            font-size: 19px;
            font-weight: 800;
            color: #ffffff;
            margin-bottom: 10px;
          }
          .mastery-card-desc {
            font-size: 13.5px;
            line-height: 1.6;
            color: rgba(255, 255, 255, 0.72);
            margin-bottom: 22px;
            flex: 1;
          }
          .mastery-explore-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 10px 26px;
            border-radius: 6px;
            background: linear-gradient(135deg, #4361EE 0%, #4DD9E5 100%);
            color: #ffffff;
            font-size: 13.5px;
            font-weight: 700;
            text-decoration: none;
            box-shadow: 0 6px 18px rgba(67, 97, 238, 0.32);
            transition: transform 0.25s ease, box-shadow 0.25s ease;
          }
          .mastery-explore-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 24px rgba(77, 217, 229, 0.42);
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
                      <Link href={`/services/${service.id}`} className="hero-btn-primary">
                        Learn More <ArrowRight size={15} className="hero-btn-arrow" />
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
