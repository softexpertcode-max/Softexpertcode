'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Plus, X, Trash2, User } from 'lucide-react';
import contentData from '@/data/content.json';
import toast from 'react-hot-toast';

interface Review {
  id: string;
  name: string;
  company: string;
  text: string;
  rating: number;
  avatar: string;
  date: string;
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [form, setForm] = useState({ name: '', company: '', text: '', rating: 5 });

  useEffect(() => {
    const stored = localStorage.getItem('sec_reviews_v2');
    if (stored) {
      setReviews(JSON.parse(stored));
    } else {
      const defaults = contentData.testimonials.map(t => ({ ...t }));
      setReviews(defaults);
      localStorage.setItem('sec_reviews_v2', JSON.stringify(defaults));
    }
  }, []);

  const save = (updated: Review[]) => {
    setReviews(updated);
    localStorage.setItem('sec_reviews_v2', JSON.stringify(updated));
  };

  const addReview = () => {
    if (!form.name.trim() || !form.text.trim()) {
      toast.error('Name aur review likhna zaroori hai!');
      return;
    }
    const review: Review = {
      id: Date.now().toString(),
      name: form.name,
      company: form.company || 'Pakistan',
      text: form.text,
      rating: form.rating,
      avatar: form.name.slice(0, 2).toUpperCase(),
      date: new Date().toLocaleDateString('en-PK', { month: 'long', year: 'numeric' }),
    };
    save([...reviews, review]);
    setForm({ name: '', company: '', text: '', rating: 5 });
    setShowForm(false);
    toast.success('Shukriya! Aapka review add ho gaya 🎉');
  };

  const deleteReview = (id: string) => {
    save(reviews.filter(r => r.id !== id));
    toast.success('Review delete ho gaya');
  };

  const avgRating = reviews.length > 0 ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '5.0';

  return (
    <section className="section" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
      <div className="container">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} style={{ textAlign: 'center', marginBottom: '48px' }}>
          <motion.div variants={fadeUp} style={{ marginBottom: '16px' }}>
            <span className="badge badge-orange">
              <Star size={12} fill="#FFB347" color="#FFB347" /> Client Reviews
            </span>
          </motion.div>
          <motion.h2 variants={fadeUp} style={{ fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 900, color: 'var(--fg)', letterSpacing: '-1.5px', marginBottom: '12px' }}>
            What Our <span className="gradient-text">Clients Say</span>
          </motion.h2>
          {/* Rating summary */}
          <motion.div variants={fadeUp} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '50px', background: 'var(--card-bg)', border: '1px solid var(--border)', marginBottom: '8px' }}>
            <div style={{ display: 'flex', gap: '2px' }}>
              {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} color="#FFB347" fill="#FFB347" />)}
            </div>
            <span style={{ fontWeight: 800, color: 'var(--fg)', fontSize: '15px' }}>{avgRating}</span>
            <span style={{ color: 'var(--muted)', fontSize: '13px' }}>({reviews.length} reviews)</span>
          </motion.div>
        </motion.div>

        {/* Reviews grid */}
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          <AnimatePresence>
            {reviews.map((review) => (
              <motion.div
                key={review.id}
                variants={fadeUp}
                layout
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -4 }}
                style={{ padding: '28px', borderRadius: '20px', background: 'var(--card-bg)', border: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}
              >
                {/* Top accent */}
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, #3B5BFF, #00D4FF)' }} />

                {/* Stars */}
                <div style={{ display: 'flex', gap: '3px', marginBottom: '14px' }}>
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} size={15} color="#FFB347" fill={s <= review.rating ? '#FFB347' : 'transparent'} />
                  ))}
                </div>

                {/* Text */}
                <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: '1.8', marginBottom: '20px', fontStyle: 'italic' }}>
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Author */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '13px', flexShrink: 0 }}>
                      {review.avatar}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--fg)' }}>{review.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{review.company} • {review.date}</div>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => deleteReview(review.id)}
                    title="Delete review"
                    style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444', flexShrink: 0 }}
                  >
                    <Trash2 size={13} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Add Review Button */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center' }}>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowForm(true)}
            className="btn-primary"
            style={{ display: 'inline-flex' }}
          >
            <Plus size={18} /> Share Your Experience
          </motion.button>
        </motion.div>
      </div>

      {/* Add Review Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowForm(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 2000, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={e => e.stopPropagation()}
              style={{ background: 'var(--card-bg, #111827)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px', padding: '32px', maxWidth: '480px', width: '100%', boxShadow: '0 25px 80px rgba(0,0,0,0.5)' }}
            >
              {/* Modal header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--fg, white)', marginBottom: '4px' }}>Write a Review</h3>
                  <p style={{ color: 'var(--muted, rgba(255,255,255,0.5))', fontSize: '13px' }}>Aapka feedback hamara har din ka motivation hai 🙏</p>
                </div>
                <motion.button whileHover={{ rotate: 90 }} onClick={() => setShowForm(false)} style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--fg, white)' }}>
                  <X size={16} />
                </motion.button>
              </div>

              {/* Star rating picker */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--muted, rgba(255,255,255,0.5))', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Rating</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[1, 2, 3, 4, 5].map(s => (
                    <motion.button
                      key={s}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setForm({ ...form, rating: s })}
                      onMouseEnter={() => setHoverRating(s)}
                      onMouseLeave={() => setHoverRating(0)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
                    >
                      <Star size={28} color="#FFB347" fill={s <= (hoverRating || form.rating) ? '#FFB347' : 'transparent'} />
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Form fields */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, color: 'var(--muted, rgba(255,255,255,0.5))', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      <User size={11} /> Name *
                    </label>
                    <input type="text" placeholder="Ahmed Ali" className="input-field" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--muted, rgba(255,255,255,0.5))', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Company</label>
                    <input type="text" placeholder="Your Company" className="input-field" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--muted, rgba(255,255,255,0.5))', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Your Review *</label>
                  <textarea rows={4} placeholder="Share your experience with SoftExpertCode..." className="input-field" value={form.text} onChange={e => setForm({ ...form, text: e.target.value })} style={{ resize: 'vertical' }} />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={addReview}
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Submit Review <ArrowRight size={16} />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ArrowRight({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>;
}
