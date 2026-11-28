'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogoSVG } from './LogoSVG';

export function SplashScreen() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem('sec_splash');
    if (!seen) {
      setShow(true);
      const t = setTimeout(() => {
        setShow(false);
        sessionStorage.setItem('sec_splash', '1');
      }, 2600);
      return () => clearTimeout(t);
    }
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            position: 'fixed', inset: 0, zIndex: 99999,
            background: 'linear-gradient(135deg, #060b18 0%, #0a1628 50%, #060b18 100%)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: '28px',
            overflow: 'hidden',
          }}
        >
          {/* Background orbs */}
          <div style={{ position: 'absolute', top: '20%', left: '15%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(59,91,255,0.15) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(40px)' }} />
          <div style={{ position: 'absolute', bottom: '20%', right: '15%', width: '250px', height: '250px', background: 'radial-gradient(circle, rgba(0,212,255,0.12) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(40px)' }} />

          {/* Logo */}
          <motion.div
            initial={{ scale: 0.3, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
            style={{ position: 'relative' }}
          >
            {/* Glow behind logo */}
            <div style={{ position: 'absolute', inset: '-20px', background: 'radial-gradient(circle, rgba(59,91,255,0.4) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(20px)' }} />
            <LogoSVG size={90} />
          </motion.div>

          {/* Brand name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            style={{ textAlign: 'center' }}
          >
            <div style={{ fontSize: '30px', fontWeight: 900, color: 'white', letterSpacing: '-1px' }}>
              SOFT<span style={{ background: 'linear-gradient(90deg, #3B5BFF, #00D4FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>EXPERT</span>CODE
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', marginTop: '6px', letterSpacing: '2px', textTransform: 'uppercase' }}
            >
              Building Tomorrow&apos;s Digital Solutions
            </motion.div>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            style={{ width: '140px', height: '2px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px', overflow: 'hidden' }}
          >
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.2, ease: 'linear', delay: 0.4 }}
              style={{ height: '100%', background: 'linear-gradient(90deg, #3B5BFF, #00D4FF, #FFB347)', borderRadius: '2px' }}
            />
          </motion.div>

          {/* Welcome text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.4 }}
            style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px', position: 'absolute', bottom: '32px' }}
          >
            Welcome 👋
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
