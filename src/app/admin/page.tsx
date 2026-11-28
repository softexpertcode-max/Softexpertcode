'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Save, LogOut, Edit3, Plus, Trash2, Users, Settings, FileText, Package, Eye, EyeOff } from 'lucide-react';
import contentData from '@/data/content.json';
import toast from 'react-hot-toast';

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'softexpert2026';

type ContentData = typeof contentData;

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [activeTab, setActiveTab] = useState<'company' | 'services' | 'team' | 'testimonials' | 'process'>('company');
  const [data, setData] = useState<ContentData>(contentData);
  const router = useRouter();

  useEffect(() => {
    const auth = sessionStorage.getItem('sec_admin_auth');
    if (auth === 'true') setIsLoggedIn(true);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (credentials.username === ADMIN_USER && credentials.password === ADMIN_PASS) {
      setIsLoggedIn(true);
      sessionStorage.setItem('sec_admin_auth', 'true');
      toast.success('Welcome back, Admin!');
    } else {
      toast.error('Invalid credentials');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('sec_admin_auth');
    router.push('/');
  };

  const handleSave = () => {
    // In production, this would call an API route to save to file/DB
    toast.success('Changes saved! (Note: Connect an API route to persist data)');
  };

  const tabs = [
    { id: 'company', label: 'Company Info', icon: Settings },
    { id: 'services', label: 'Services', icon: Package },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'testimonials', label: 'Testimonials', icon: FileText },
    { id: 'process', label: 'Process', icon: Edit3 },
  ] as const;

  if (!isLoggedIn) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #060b18, #0d1a3a)', padding: '20px' }}>
        <div style={{ width: '100%', maxWidth: '400px', padding: '40px', borderRadius: '24px', background: '#111827', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '18px', background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Settings size={28} color="white" />
            </div>
            <h1 style={{ fontSize: '24px', fontWeight: 800, color: 'white', marginBottom: '8px' }}>Admin Panel</h1>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>SoftExpertCode CMS</p>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Username</label>
              <input
                type="text" required placeholder="admin"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: '15px', outline: 'none' }}
              />
            </div>
            <div style={{ position: 'relative' }}>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Password</label>
              <input
                type={showPass ? 'text' : 'password'} required placeholder="••••••••"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                style={{ width: '100%', padding: '12px 48px 12px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: '15px', outline: 'none' }}
              />
              <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: '14px', top: '38px', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)' }}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <button type="submit" style={{ padding: '14px', borderRadius: '50px', background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '15px', marginTop: '8px' }}>
              Login to Admin
            </button>
          </form>
          <p style={{ textAlign: 'center', marginTop: '20px', color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>
            Default: admin / softexpert2026
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)', paddingTop: '80px' }}>
      {/* Admin Header */}
      <div style={{ background: '#111827', borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '16px 0', position: 'sticky', top: '64px', zIndex: 100 }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ color: 'white', fontSize: '20px', fontWeight: 800 }}>Admin Panel</h1>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>SoftExpertCode CMS</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={handleSave} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 20px', borderRadius: '50px', background: 'linear-gradient(135deg, #3B5BFF, #00D4FF)', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}>
              <Save size={16} /> Save Changes
            </button>
            <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 20px', borderRadius: '50px', background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '24px', alignItems: 'start' }}>
          {/* Sidebar */}
          <div style={{ padding: '16px', borderRadius: '20px', background: 'var(--card-bg)', border: '1px solid var(--border)', position: 'sticky', top: '160px' }}>
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '12px 14px', borderRadius: '12px', border: 'none', cursor: 'pointer',
                  background: activeTab === id ? 'rgba(59,91,255,0.1)' : 'transparent',
                  color: activeTab === id ? '#3B5BFF' : 'var(--text-muted)',
                  fontWeight: activeTab === id ? 700 : 500, fontSize: '14px',
                  marginBottom: '4px', textAlign: 'left',
                  transition: 'all 0.2s ease',
                }}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div style={{ padding: '28px', borderRadius: '20px', background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
            {activeTab === 'company' && (
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '24px', color: 'var(--foreground)' }}>Company Information</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                  {Object.entries(data.company).map(([key, value]) => (
                    <div key={key}>
                      <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{key}</label>
                      <input
                        type="text"
                        className="input-field"
                        value={value}
                        onChange={(e) => setData({ ...data, company: { ...data.company, [key]: e.target.value } })}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'services' && (
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '24px', color: 'var(--foreground)' }}>Services</h2>
                {data.services.map((service, i) => (
                  <div key={service.id} style={{ padding: '20px', borderRadius: '16px', border: '1px solid var(--border)', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--foreground)' }}>{service.title}</h3>
                      <span style={{ padding: '4px 12px', borderRadius: '50px', background: `${service.color}15`, color: service.color, fontSize: '12px', fontWeight: 600 }}>From {service.startingPrice}</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                      <div>
                        <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>TITLE</label>
                        <input type="text" className="input-field" value={service.title} onChange={(e) => { const s = [...data.services]; s[i] = { ...s[i], title: e.target.value }; setData({ ...data, services: s }); }} />
                      </div>
                      <div>
                        <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>STARTING PRICE</label>
                        <input type="text" className="input-field" value={service.startingPrice} onChange={(e) => { const s = [...data.services]; s[i] = { ...s[i], startingPrice: e.target.value }; setData({ ...data, services: s }); }} />
                      </div>
                      <div>
                        <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>DELIVERY TIME</label>
                        <input type="text" className="input-field" value={service.deliveryTime} onChange={(e) => { const s = [...data.services]; s[i] = { ...s[i], deliveryTime: e.target.value }; setData({ ...data, services: s }); }} />
                      </div>
                    </div>
                    <div style={{ marginTop: '12px' }}>
                      <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>SHORT DESCRIPTION</label>
                      <textarea rows={2} className="input-field" value={service.shortDesc} onChange={(e) => { const s = [...data.services]; s[i] = { ...s[i], shortDesc: e.target.value }; setData({ ...data, services: s }); }} style={{ resize: 'vertical' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'team' && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                  <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--foreground)' }}>Team Members</h2>
                  <button
                    onClick={() => setData({ ...data, team: [...data.team, { name: 'New Member', role: 'Role', bio: 'Bio here', image: '/team/new.jpg' }] })}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '50px', background: 'rgba(59,91,255,0.1)', color: '#3B5BFF', border: '1px solid rgba(59,91,255,0.3)', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}
                  >
                    <Plus size={14} /> Add Member
                  </button>
                </div>
                {data.team.map((member, i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', padding: '20px', borderRadius: '16px', border: '1px solid var(--border)', marginBottom: '12px', alignItems: 'end' }}>
                    <div>
                      <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>NAME</label>
                      <input type="text" className="input-field" value={member.name} onChange={(e) => { const t = [...data.team]; t[i] = { ...t[i], name: e.target.value }; setData({ ...data, team: t }); }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>ROLE</label>
                      <input type="text" className="input-field" value={member.role} onChange={(e) => { const t = [...data.team]; t[i] = { ...t[i], role: e.target.value }; setData({ ...data, team: t }); }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>BIO</label>
                      <input type="text" className="input-field" value={member.bio} onChange={(e) => { const t = [...data.team]; t[i] = { ...t[i], bio: e.target.value }; setData({ ...data, team: t }); }} />
                    </div>
                    <button onClick={() => { const t = data.team.filter((_, idx) => idx !== i); setData({ ...data, team: t }); }} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '12px 16px', borderRadius: '12px', background: 'rgba(239,68,68,0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.2)', cursor: 'pointer', fontWeight: 600, fontSize: '13px', justifyContent: 'center' }}>
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'testimonials' && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                  <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--foreground)' }}>Testimonials</h2>
                  <button
                    onClick={() => setData({ ...data, testimonials: [...data.testimonials, { id: `rev-${Date.now()}`, name: 'Client Name', company: 'Company', text: 'Review text here...', rating: 5, avatar: 'CN', date: 'Just now' }] })}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '50px', background: 'rgba(59,91,255,0.1)', color: '#3B5BFF', border: '1px solid rgba(59,91,255,0.3)', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}
                  >
                    <Plus size={14} /> Add Testimonial
                  </button>
                </div>
                {data.testimonials.map((t, i) => (
                  <div key={i} style={{ padding: '20px', borderRadius: '16px', border: '1px solid var(--border)', marginBottom: '12px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', marginBottom: '12px' }}>
                      <div>
                        <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>NAME</label>
                        <input type="text" className="input-field" value={t.name} onChange={(e) => { const arr = [...data.testimonials]; arr[i] = { ...arr[i], name: e.target.value }; setData({ ...data, testimonials: arr }); }} />
                      </div>
                      <div>
                        <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>COMPANY</label>
                        <input type="text" className="input-field" value={t.company} onChange={(e) => { const arr = [...data.testimonials]; arr[i] = { ...arr[i], company: e.target.value }; setData({ ...data, testimonials: arr }); }} />
                      </div>
                      <div>
                        <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>RATING (1-5)</label>
                        <input type="number" min={1} max={5} className="input-field" value={t.rating} onChange={(e) => { const arr = [...data.testimonials]; arr[i] = { ...arr[i], rating: parseInt(e.target.value) }; setData({ ...data, testimonials: arr }); }} />
                      </div>
                    </div>
                    <div style={{ marginBottom: '12px' }}>
                      <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>REVIEW</label>
                      <textarea rows={3} className="input-field" value={t.text} onChange={(e) => { const arr = [...data.testimonials]; arr[i] = { ...arr[i], text: e.target.value }; setData({ ...data, testimonials: arr }); }} style={{ resize: 'vertical' }} />
                    </div>
                    <button onClick={() => { const arr = data.testimonials.filter((_, idx) => idx !== i); setData({ ...data, testimonials: arr }); }} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '10px', background: 'rgba(239,68,68,0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.2)', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}>
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'process' && (
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '24px', color: 'var(--foreground)' }}>Process Steps</h2>
                {data.process.map((step, i) => (
                  <div key={step.step} style={{ padding: '20px', borderRadius: '16px', border: '1px solid var(--border)', marginBottom: '12px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '12px', marginBottom: '12px' }}>
                      <div>
                        <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>STEP TITLE</label>
                        <input type="text" className="input-field" value={step.title} onChange={(e) => { const arr = [...data.process]; arr[i] = { ...arr[i], title: e.target.value }; setData({ ...data, process: arr }); }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>DESCRIPTION</label>
                      <textarea rows={3} className="input-field" value={step.description} onChange={(e) => { const arr = [...data.process]; arr[i] = { ...arr[i], description: e.target.value }; setData({ ...data, process: arr }); }} style={{ resize: 'vertical' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
