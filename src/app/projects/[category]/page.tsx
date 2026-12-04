'use client';

import { use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Phone } from 'lucide-react';
import { projectCategories } from '@/data/projects';

export default function ProjectCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = use(params);
  const category = projectCategories.find((c) => c.slug === slug);
  if (!category) return notFound();

  return (
    <>
      {/* ── HERO SECTION ── */}
      <section
        style={{
          padding: '140px 0 80px',
          background:
            'radial-gradient(circle at 50% 35%, rgba(67, 97, 238, 0.22) 0%, rgba(77, 217, 229, 0.08) 32%, transparent 60%), linear-gradient(180deg, #060b18 0%, #091228 100%)',
          textAlign: 'center',
          borderBottom: '1px solid rgba(77, 217, 229, 0.25)',
        }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/#our-mastery"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 600,
                color: '#4DD9E5',
                textDecoration: 'none',
                marginBottom: '20px',
              }}
            >
              <ArrowLeft size={14} />
              <span>Back to {category.title}</span>
            </Link>

            <h1
              style={{
                fontSize: 'clamp(32px, 5vw, 52px)',
                fontWeight: 900,
                color: '#ffffff',
                letterSpacing: '-1.5px',
                marginBottom: '14px',
              }}
            >
              Projects We Have Done
            </h1>

            <p
              style={{
                fontSize: '16px',
                color: 'rgba(255, 255, 255, 0.72)',
                maxWidth: '580px',
                margin: '0 auto 28px',
                lineHeight: 1.65,
              }}
            >
              {category.heroSubtitle}
            </p>

            <Link href="/contact" className="proj-hero-btn">
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── SAMPLES GRID ── */}
      <section style={{ padding: '72px 0 96px', background: '#060b18' }}>
        <div className="container">
          <div style={{ marginBottom: '36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.4px', textTransform: 'uppercase', color: '#FFB347' }}>
                {category.title}
              </span>
              <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#ffffff', marginTop: '4px' }}>
                Featured Case Samples
              </h2>
            </div>
          </div>

          <div className="proj-samples-grid">
            {category.samples.map((sample, idx) => (
              <motion.article
                key={sample.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="proj-sample-card"
              >
                <div className="proj-sample-thumb">
                  <img
                    src={sample.image}
                    alt={sample.title}
                    className="proj-sample-img"
                  />
                </div>
                <div className="proj-sample-body">
                  <span className="proj-sample-tech">{sample.tech}</span>
                  <h3 className="proj-sample-title">{sample.title}</h3>
                  <p className="proj-sample-desc">{sample.desc}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA BANNER ── */}
      <section
        style={{
          padding: '56px 0',
          background: 'linear-gradient(180deg, #091228 0%, #060b18 100%)',
          borderTop: '1px solid rgba(77, 217, 229, 0.18)',
        }}
      >
        <div className="container">
          <div className="proj-cta-row">
            <h2 className="proj-cta-heading">
              Your Solutions Are One Call Away,
              <br />
              Let&apos;s Reach Out Today!
            </h2>
            <div className="proj-cta-actions">
              <Link href="/contact" className="proj-cta-primary">
                Contact Us <ArrowRight size={15} />
              </Link>
              <a
                href="https://wa.me/923154863847"
                target="_blank"
                rel="noopener noreferrer"
                className="proj-cta-secondary"
              >
                <Phone size={15} /> Talk Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .proj-hero-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 32px;
          border-radius: 100px;
          background: linear-gradient(135deg, #4361EE 0%, #4DD9E5 100%);
          color: #ffffff;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 8px 24px rgba(67, 97, 238, 0.35);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .proj-hero-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(77, 217, 229, 0.45);
        }
        .proj-samples-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .proj-sample-card {
          background: linear-gradient(180deg, rgba(21, 32, 96, 0.42) 0%, rgba(10, 16, 40, 0.9) 100%);
          border: 1px solid rgba(77, 217, 229, 0.22);
          border-radius: 16px;
          overflow: hidden;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .proj-sample-card:hover {
          border-color: #4DD9E5;
          box-shadow: 0 18px 40px rgba(67, 97, 238, 0.25);
        }
        .proj-sample-thumb {
          padding: 18px 18px 14px;
          background: rgba(255, 255, 255, 0.04);
        }
        .proj-sample-img {
          width: 100%;
          height: 180px;
          object-fit: cover;
          border-radius: 10px;
          display: block;
        }
        .proj-sample-body {
          padding: 18px 20px 24px;
        }
        .proj-sample-tech {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          color: #FFB347;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          margin-bottom: 6px;
        }
        .proj-sample-title {
          font-size: 18px;
          font-weight: 800;
          color: #4DD9E5;
          margin-bottom: 10px;
        }
        .proj-sample-desc {
          font-size: 14px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.78);
        }
        .proj-cta-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
        }
        .proj-cta-heading {
          font-size: clamp(22px, 3vw, 32px);
          font-weight: 800;
          color: #ffffff;
          line-height: 1.25;
        }
        .proj-cta-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        .proj-cta-primary,
        .proj-cta-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 26px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .proj-cta-primary {
          background: linear-gradient(135deg, #4361EE 0%, #4DD9E5 100%);
          color: #ffffff;
        }
        .proj-cta-secondary {
          background: rgba(67, 97, 238, 0.2);
          border: 1px solid rgba(77, 217, 229, 0.45);
          color: #ffffff;
        }
        .proj-cta-primary:hover,
        .proj-cta-secondary:hover {
          transform: translateY(-2px);
        }
        @media (max-width: 960px) {
          .proj-samples-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 620px) {
          .proj-samples-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
