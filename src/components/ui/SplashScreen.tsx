'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export function SplashScreen() {
  const [show, setShow] = useState(true); // har baar dikhao

  useEffect(() => {
    const t = setTimeout(() => {
      setShow(false);
    }, 3200); // 3.2 seconds
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: 'linear-gradient(145deg, #04081a 0%, #0a1535 40%, #0d1e45 70%, #04081a 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0px',
            overflow: 'hidden',
          }}
        >
          {/* ── Background Orbs ── */}
          <div style={{
            position: 'absolute', top: '10%', left: '5%',
            width: '500px', height: '500px',
            background: 'radial-gradient(circle, rgba(59,91,255,0.12) 0%, transparent 70%)',
            borderRadius: '50%', filter: 'blur(60px)',
          }} />
          <div style={{
            position: 'absolute', bottom: '10%', right: '5%',
            width: '400px', height: '400px',
            background: 'radial-gradient(circle, rgba(0,212,255,0.09) 0%, transparent 70%)',
            borderRadius: '50%', filter: 'blur(60px)',
          }} />

          {/* ── Particle Dots ── */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 2 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
              style={{
                position: 'absolute',
                width: i % 2 === 0 ? '6px' : '4px',
                height: i % 2 === 0 ? '6px' : '4px',
                borderRadius: '50%',
                background: i % 3 === 0 ? '#3B5BFF' : i % 3 === 1 ? '#00D4FF' : '#FFB347',
                top: `${15 + i * 12}%`,
                left: `${8 + i * 14}%`,
              }}
            />
          ))}

          {/* ── LOGO with Shine Animation ── */}
          <motion.div
            initial={{ scale: 0.4, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
            style={{ position: 'relative', marginBottom: '32px' }}
          >
            {/* Glow Ring */}
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                inset: '-24px',
                background: 'radial-gradient(circle, rgba(59,91,255,0.5) 0%, transparent 70%)',
                borderRadius: '50%',
                filter: 'blur(16px)',
              }}
            />

            {/* Logo Container */}
            <div style={{
              position: 'relative',
              width: '130px',
              height: '130px',
              borderRadius: '32px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(59,91,255,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(59,91,255,0.1)',
            }}>
              <Image
                src="/logo.png"
                alt="SoftExpert Code"
                width={90}
                height={90}
                style={{ objectFit: 'contain', position: 'relative', zIndex: 1 }}
              />

              {/* ✨ Shine / Light Sweep Animation */}
              <motion.div
                animate={{ x: ['-150%', '250%'] }}
                transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  top: 0, bottom: 0,
                  width: '50%',
                  background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.35) 50%, transparent 100%)',
                  transform: 'skewX(-15deg)',
                  zIndex: 2,
                }}
              />
            </div>
          </motion.div>

          {/* ── Brand Name ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '10px' }}
          >
            <div style={{
              fontSize: '34px',
              fontWeight: 900,
              color: 'white',
              letterSpacing: '-1.5px',
              lineHeight: 1,
            }}>
              SOFT
              <span style={{
                background: 'linear-gradient(90deg, #3B5BFF, #00D4FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>EXPERT</span>
              CODE
            </div>
          </motion.div>

          {/* ── Welcome Text ── */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            style={{ textAlign: 'center', marginBottom: '44px' }}
          >
            <div style={{
              fontSize: '17px',
              color: 'rgba(255,255,255,0.55)',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              fontWeight: 500,
            }}>
              Welcome
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              style={{
                fontSize: '12px',
                color: 'rgba(255,255,255,0.25)',
                marginTop: '6px',
                letterSpacing: '1.5px',
              }}
            >
              Pakistan's Premier Software House
            </motion.div>
          </motion.div>

          {/* ── Progress Bar ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            style={{
              width: '180px',
              height: '3px',
              background: 'rgba(255,255,255,0.07)',
              borderRadius: '3px',
              overflow: 'hidden',
            }}
          >
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.8, ease: 'linear', delay: 0.4 }}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #3B5BFF, #00D4FF, #FFB347)',
                borderRadius: '3px',
              }}
            />
          </motion.div>

          {/* ── Loading Dots ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            style={{ display: 'flex', gap: '6px', marginTop: '20px' }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.4, 1], opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                style={{
                  width: '6px', height: '6px',
                  borderRadius: '50%',
                  background: i === 0 ? '#3B5BFF' : i === 1 ? '#00D4FF' : '#FFB347',
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
