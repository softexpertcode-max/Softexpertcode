import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPage() {
  return (
    <section style={{ padding: '140px 0 80px', background: 'var(--background)', minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', textDecoration: 'none', fontSize: '14px', marginBottom: '32px' }}>
          <ArrowLeft size={16} /> Back to Home
        </Link>
        <h1 style={{ fontSize: '48px', fontWeight: 900, marginBottom: '16px', color: 'var(--foreground)' }}>Privacy Policy</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Last updated: {new Date().toLocaleDateString()}</p>
        
        {[
          { title: 'Information We Collect', body: 'We collect information you provide directly to us, such as when you fill out our contact form, including your name, email address, phone number, and project details.' },
          { title: 'How We Use Your Information', body: 'We use the information we collect to respond to your inquiries, provide our services, send project updates, and improve our website and services.' },
          { title: 'Information Sharing', body: 'We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as required by law.' },
          { title: 'Data Security', body: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.' },
          { title: 'Contact Us', body: 'If you have any questions about this Privacy Policy, please contact us at info@softexpertcode.com or call +92 315 4863847.' },
        ].map(({ title, body }) => (
          <div key={title} style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '12px', color: 'var(--foreground)' }}>{title}</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '15px' }}>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
