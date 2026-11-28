import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service',
};

export default function TermsPage() {
  return (
    <section style={{ padding: '140px 0 80px', background: 'var(--background)', minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', textDecoration: 'none', fontSize: '14px', marginBottom: '32px' }}>
          <ArrowLeft size={16} /> Back to Home
        </Link>
        <h1 style={{ fontSize: '48px', fontWeight: 900, marginBottom: '16px', color: 'var(--foreground)' }}>Terms of Service</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Last updated: {new Date().toLocaleDateString()}</p>
        
        {[
          { title: 'Acceptance of Terms', body: 'By accessing and using SoftExpertCode\'s website and services, you accept and agree to be bound by these Terms of Service.' },
          { title: 'Services', body: 'SoftExpertCode provides web development, AI automation, SQA, digital marketing, social media management, and digital growth services. Service details are outlined in individual project agreements.' },
          { title: 'Payment Terms', body: 'Payment terms are outlined in individual project agreements. We typically require a deposit before work begins, with the remainder due upon project completion or milestone delivery.' },
          { title: 'Intellectual Property', body: 'Upon full payment, clients receive ownership of the deliverables created specifically for their project. SoftExpertCode retains rights to general methodologies, frameworks, and tools used.' },
          { title: 'Limitation of Liability', body: 'SoftExpertCode shall not be liable for any indirect, incidental, special, or consequential damages resulting from use of our services.' },
          { title: 'Contact', body: 'For questions about these terms, contact us at info@softexpertcode.com.' },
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
