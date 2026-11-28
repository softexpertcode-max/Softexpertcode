'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Code2, Bot, ShieldCheck, TrendingUp, Share2, Rocket, ArrowRight, Clock, Sparkles } from 'lucide-react';
import contentData from '@/data/content.json';

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  Code2, Bot, ShieldCheck, TrendingUp, Share2, Rocket,
};

export default function ServicesPage() {
  const { services } = contentData;

  return (
    <>
      {/* Hero */}
      <section className="mesh-bg" style={{ padding: '140px 0 80px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(59,91,255,0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="badge"
            style={{ marginBottom: '20px' }}
          >
            <Sparkles size={14} /> What We Offer
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ fontSize: 'clamp(36px, 6vw, 68px)', fontWeight: 900, color: 'white', marginBottom: '20px', letterSpacing: '-2px', lineHeight: 1.08 }}
          >
            Our <span className="gradient-text">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ color: 'rgba(255,255,255,0.68)', fontSize: '18px', maxWidth: '580px', margin: '0 auto', lineHeight: 1.7 }}
          >
            Modern software, AI automation, aur growth solutions — sab kuch PKR pricing ke saath, Pakistani aur international businesses ke liye.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section style={{ padding: '80px 0 110px', background: 'var(--background)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '28px' }}>
            {services.map((service, idx) => {
              const Icon = iconMap[service.icon] || Code2;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -6 }}
                  style={{
                    borderRadius: '24px',
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                    transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
                  }}
                >
                  {/* Gradient Visual Header */}
                  <div
                    style={{
                      height: '160px',
                      background: service.gradient || `linear-gradient(135deg, ${service.color}, #00D4FF)`,
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundImage: 'radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)',
                        backgroundSize: '18px 18px',
                        opacity: 0.6,
                      }}
                    />
                    <div
                      style={{
                        position: 'relative',
                        zIndex: 1,
                        width: '72px',
                        height: '72px',
                        borderRadius: '20px',
                        background: 'rgba(255,255,255,0.16)',
                        backdropFilter: 'blur(12px)',
                        border: '1px solid rgba(255,255,255,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 12px 32px rgba(0,0,0,0.2)',
                      }}
                    >
                      <Icon size={34} color="white" />
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '12px',
                        right: '14px',
                        padding: '4px 12px',
                        borderRadius: '50px',
                        background: 'rgba(0,0,0,0.35)',
                        backdropFilter: 'blur(8px)',
                        color: 'white',
                        fontSize: '12px',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                      }}
                    >
                      <Clock size={12} /> {service.deliveryTime}
                    </div>
                  </div>

                  {/* Body */}
                  <div style={{ padding: '28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '10px', color: 'var(--foreground)' }}>
                      {service.title}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14.5px', lineHeight: 1.7, marginBottom: '20px', flex: 1 }}>
                      {service.shortDesc}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
                      {service.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          style={{
                            padding: '4px 10px',
                            borderRadius: '20px',
                            fontSize: '11.5px',
                            fontWeight: 600,
                            background: `${service.color}14`,
                            color: service.color,
                            border: `1px solid ${service.color}28`,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '18px', borderTop: '1px solid var(--border)' }}>
                      <div>
                        <span style={{ color: 'var(--text-muted)', fontSize: '12px', display: 'block' }}>Starting from</span>
                        <div style={{ color: service.color, fontWeight: 800, fontSize: '18px' }}>{service.startingPrice}</div>
                      </div>
                      <Link
                        href={`/services/${service.id}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '10px 20px',
                          borderRadius: '50px',
                          background: `linear-gradient(135deg, ${service.color}, #00D4FF)`,
                          color: 'white',
                          textDecoration: 'none',
                          fontSize: '13.5px',
                          fontWeight: 700,
                          boxShadow: `0 6px 20px ${service.color}35`,
                        }}
                      >
                        View Details <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
