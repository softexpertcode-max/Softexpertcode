'use client';

import { useState } from 'react';
import { MessageCircle, X, Phone } from 'lucide-react';

export function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);

  const contacts = [
    { name: 'Muhammad Murta', number: '923154863847', label: 'CEO' },
    { name: 'Support Team', number: '923110105360', label: 'Support' },
  ];

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 1000, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
      
      {isOpen && (
        <div style={{
          background: 'var(--card-bg, #111827)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '20px',
          padding: '20px',
          width: '260px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          animation: 'fadeInUp 0.3s ease',
        }}>
          <div style={{ marginBottom: '12px' }}>
            <p style={{ color: '#9ca3af', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Chat with us on</p>
            <p style={{ color: 'var(--foreground, #e2e8f0)', fontSize: '15px', fontWeight: 700 }}>WhatsApp</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {contacts.map((c) => (
              <a
                key={c.number}
                href={`https://wa.me/${c.number}?text=Hi SoftExpertCode! I'd like to discuss a project.`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 14px',
                  background: 'rgba(37, 211, 102, 0.1)',
                  border: '1px solid rgba(37, 211, 102, 0.2)',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(37, 211, 102, 0.2)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateX(-4px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(37, 211, 102, 0.1)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateX(0)';
                }}
              >
                <div style={{ width: '36px', height: '36px', background: '#25D366', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Phone size={16} color="white" />
                </div>
                <div>
                  <p style={{ color: 'var(--foreground, #e2e8f0)', fontSize: '13px', fontWeight: 600 }}>{c.name}</p>
                  <p style={{ color: '#9ca3af', fontSize: '11px' }}>{c.label}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="WhatsApp Chat"
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: '#25D366',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(37, 211, 102, 0.5)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          position: 'relative',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.transform = 'scale(1.1)';
          (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 30px rgba(37, 211, 102, 0.6)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
          (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(37, 211, 102, 0.5)';
        }}
      >
        {/* Pulse ring */}
        <span style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          background: '#25D366',
          opacity: 0.4,
          animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite',
        }} />
        {isOpen 
          ? <X size={24} color="white" style={{ position: 'relative', zIndex: 1 }} />
          : <MessageCircle size={26} color="white" style={{ position: 'relative', zIndex: 1 }} />
        }
      </button>

      <style>{`
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
