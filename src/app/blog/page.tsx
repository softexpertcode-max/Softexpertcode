'use client';

import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';

const posts = [
  {
    slug: 'why-your-business-needs-a-fast-website',
    title: 'Why Your Business Needs a Fast Website in 2025',
    excerpt: 'Speed is not just a technical metric — it directly impacts your revenue. Here\'s the data and what you can do about it.',
    category: 'Web Development',
    readTime: '5 min read',
    date: 'Nov 2026',
    color: '#3B5BFF',
  },
  {
    slug: 'ai-automation-for-pakistani-businesses',
    title: 'AI Automation for Pakistani Businesses: Where to Start',
    excerpt: 'AI is not just for Silicon Valley giants. Here\'s how small and medium businesses in Pakistan can start automating today.',
    category: 'AI & Automation',
    readTime: '7 min read',
    date: 'Nov 2026',
    color: '#FFB347',
  },
  {
    slug: 'react-native-vs-flutter-2025',
    title: 'React Native vs Flutter: Which to Choose in 2025',
    excerpt: 'Both are great cross-platform frameworks. The right choice depends on your team, timeline, and goals. Here\'s our honest take.',
    category: 'Mobile Development',
    readTime: '6 min read',
    date: 'Oct 2026',
    color: '#00D4FF',
  },
  {
    slug: 'ux-mistakes-killing-conversions',
    title: '5 UX Mistakes That Are Killing Your Conversions',
    excerpt: 'Your design might be beautiful — but if users are leaving without converting, something is broken. Here\'s what to fix.',
    category: 'UI/UX Design',
    readTime: '4 min read',
    date: 'Oct 2026',
    color: '#EC4899',
  },
  {
    slug: 'seo-for-pakistan-businesses',
    title: 'SEO for Pakistani Businesses: A Practical Guide',
    excerpt: 'Ranking on Google in Pakistan requires a different strategy than global SEO. Here\'s exactly what works.',
    category: 'Digital Marketing',
    readTime: '8 min read',
    date: 'Sep 2026',
    color: '#7C3AED',
  },
  {
    slug: 'custom-software-vs-off-the-shelf',
    title: 'Custom Software vs Off-the-Shelf: The Real Cost Comparison',
    excerpt: 'Generic software seems cheaper upfront. But is it really? We break down the total cost of ownership honestly.',
    category: 'Custom Software',
    readTime: '6 min read',
    date: 'Sep 2026',
    color: '#10B981',
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section style={{
        padding: '130px 0 70px',
        background: 'linear-gradient(135deg, #060b18 0%, #0d1a3a 100%)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'inline-flex', padding: '6px 18px', borderRadius: '50px',
            background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
            marginBottom: '20px',
          }}>
            <span style={{ color: '#10B981', fontSize: '12px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>
              Insights and Guides
            </span>
          </div>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 68px)', fontWeight: 900, color: '#ffffff', letterSpacing: '-2px', lineHeight: 1.08, marginBottom: '16px' }}>
            Our Blog
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '18px', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>
            Tips, guides, and honest insights from our team of developers, designers, and marketers
          </p>
        </div>
      </section>

      {/* Posts */}
      <section style={{ padding: '80px 0 120px', background: '#070c1a' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px' }}>
            {posts.map(post => (
              <article key={post.slug} style={{
                borderRadius: '20px', overflow: 'hidden',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                display: 'flex', flexDirection: 'column',
                transition: 'transform 0.25s, box-shadow 0.25s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-5px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 50px rgba(0,0,0,0.3)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
              >
                {/* Color header */}
                <div style={{ height: '6px', background: `linear-gradient(90deg, ${post.color}, #00D4FF)` }} />
                <div style={{ padding: '28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                    <span style={{
                      padding: '4px 12px', borderRadius: '50px', fontSize: '11px', fontWeight: 700,
                      background: `${post.color}12`, color: post.color, border: `1px solid ${post.color}25`,
                      textTransform: 'uppercase', letterSpacing: '0.4px',
                    }}>{post.category}</span>
                    <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={12} /> {post.readTime}
                    </span>
                  </div>
                  <h2 style={{ fontSize: '19px', fontWeight: 800, color: '#ffffff', lineHeight: 1.35, marginBottom: '12px', flex: 1 }}>
                    {post.title}
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '14px', lineHeight: '1.7', marginBottom: '20px' }}>
                    {post.excerpt}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>{post.date}</span>
                    <Link href="/contact" style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      color: post.color, textDecoration: 'none', fontSize: '13px', fontWeight: 700,
                    }}>
                      Read More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA */}
          <div style={{ marginTop: '72px', textAlign: 'center', padding: '56px 32px', borderRadius: '24px', background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.12)' }}>
            <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 40px)', fontWeight: 900, color: '#ffffff', marginBottom: '12px' }}>Have a project in mind?</h2>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '16px', marginBottom: '28px' }}>Let&apos;s turn it into something great together</p>
            <Link href="/contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '14px 36px', borderRadius: '50px', textDecoration: 'none',
              background: 'linear-gradient(135deg, #10B981, #3B5BFF)',
              color: '#ffffff', fontWeight: 700, fontSize: '15px',
            }}>
              Start a Conversation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
