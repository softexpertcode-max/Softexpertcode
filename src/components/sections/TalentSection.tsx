'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, X, CheckCircle2, Loader2 } from 'lucide-react';

interface TalentRole {
  num: string;
  title: string;
  desc: string;
}

const talentRoles: TalentRole[] = [
  {
    num: '01',
    title: 'Software Project Manager',
    desc: 'We are looking for someone who can independently manage projects from client requirement gathering to final deployment.',
  },
  {
    num: '02',
    title: 'Business Analyst',
    desc: 'Turns complex business requirements into clear technical roadmaps, user stories, and data-backed product specs.',
  },
  {
    num: '03',
    title: 'Full Stack Developer',
    desc: 'Dedicated developers that build robust, scalable web platforms using Next.js, React, Node.js, and cloud databases.',
  },
  {
    num: '04',
    title: 'UI/UX Designer',
    desc: 'Crafts intuitive, high-converting user interfaces, design systems, and interactive Figma prototypes users love.',
  },
  {
    num: '05',
    title: 'Mobile App Developer',
    desc: 'Builds fast, smooth iOS and Android applications using React Native and Flutter with native performance.',
  },
  {
    num: '06',
    title: 'AI & Automation Engineer',
    desc: 'Integrates custom AI chatbots, LLM workflows, and intelligent automation pipelines to save hours every day.',
  },
  {
    num: '07',
    title: 'QA Engineer',
    desc: 'Verifies software quality across web, mobile, and APIs with thorough manual and automated testing before launch.',
  },
  {
    num: '08',
    title: 'DevOps & Cloud Specialist',
    desc: 'Manages CI/CD pipelines, Docker containers, AWS/Vercel deployments, and 99.9% uptime monitoring.',
  },
  {
    num: '09',
    title: 'SEO & Growth Specialist',
    desc: 'Crafts data-driven SEO and digital marketing strategies that propel website rankings and qualified leads.',
  },
];

const CARDS_PER_PAGE = 4;

export function TalentSection() {
  const [startIndex, setStartIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    role: talentRoles[0].title,
    projectType: 'Web Application',
    aboutProject: '',
    startDate: '',
    duration: '1–3 Months',
    budget: '$1,000 – $3,000',
  });

  const visibleRoles = Array.from({ length: CARDS_PER_PAGE }, (_, i) => {
    return talentRoles[(startIndex + i) % talentRoles.length];
  });

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + talentRoles.length) % talentRoles.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % talentRoles.length);
  };

  const openModalWithRole = (roleTitle: string) => {
    setForm((prev) => ({ ...prev, role: roleTitle }));
    setStep(1);
    setSubmitted(false);
    setErrorMsg('');
    setIsModalOpen(true);
  };

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isModalOpen]);

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = form.name.trim();
    const phoneDigits = form.phone.replace(/\D/g, '');
    const cleanEmail = form.email.trim();

    if (!/^[A-Za-z\s.'-]{2,60}$/.test(cleanName)) {
      setErrorMsg('Please enter a valid Name (letters only, at least 2 characters).');
      return;
    }
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setErrorMsg('Please enter a valid Phone Number (7 to 15 digits only).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid Email address (e.g. name@example.com).');
      return;
    }

    setErrorMsg('');
    setStep(2);
  };

  const handleStep2Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.role.trim() || !form.projectType.trim()) {
      setErrorMsg('Please select a Role and Project Type.');
      return;
    }
    if (form.aboutProject.trim().length < 5) {
      setErrorMsg('Please write a few words about your project (at least 5 characters).');
      return;
    }
    setErrorMsg('');
    setStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.duration || !form.budget) {
      setErrorMsg('Please select Project Duration and Budget Range.');
      return;
    }
    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('https://formsubmit.co/ajax/softexpertcode@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Hire Request: ${form.role} — ${form.name}`,
          _captcha: 'false',
          _template: 'table',
          Name: form.name,
          Phone: form.phone,
          Email: form.email,
          Role_Needed: form.role,
          Project_Type: form.projectType,
          About_Project: form.aboutProject || 'Not provided',
          Estimated_Start_Date: form.startDate || 'Flexible',
          Project_Duration: form.duration,
          Budget_Range: form.budget,
        }),
      });

      if (!res.ok) throw new Error('Submission failed');
      setSubmitted(true);
    } catch {
      setErrorMsg(
        'Could not send automatically. Please try again or email softexpertcode@gmail.com directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="flexible-talent"
      style={{
        position: 'relative',
        padding: '92px 0 100px',
        background:
          'radial-gradient(circle at 50% 10%, rgba(67, 97, 238, 0.14) 0%, transparent 50%), #060b18',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          style={{ textAlign: 'center', marginBottom: '56px' }}
        >
          <span className="talent-eyebrow">Our Unmatched Professionals</span>
          <h2 className="talent-heading">Flexible Talent For Your Business!</h2>
        </motion.div>

        <div className="talent-carousel-shell">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous talent roles"
            className="talent-arrow-btn talent-arrow-left"
          >
            <ArrowLeft size={18} />
          </button>

          <div className="talent-cards-grid">
            {visibleRoles.map((item, idx) => (
              <motion.article
                key={item.num}
                layout
                initial={{ opacity: 0, y: 38 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  layout: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="talent-card"
              >
                <div className="talent-card-top">
                  <span className="talent-bg-num">{item.num}</span>
                  <h3 className="talent-role-title">{item.title}</h3>
                </div>

                <p className="talent-role-desc">{item.desc}</p>

                <button
                  type="button"
                  onClick={() => openModalWithRole(item.title)}
                  className="talent-learn-btn"
                >
                  <span className="talent-learn-line" />
                  <span>Learn More</span>
                </button>
              </motion.article>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next talent roles"
            className="talent-arrow-btn talent-arrow-right"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* ── 3-STEP HIRE MODAL ── */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="hire-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hire-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="hire-modal-card"
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
                className="hire-modal-close"
              >
                <X size={20} />
              </button>

              <div className="hire-modal-header">
                <h2 id="hire-modal-title" className="hire-modal-title">
                  WANT TO HIRE A TEAM?
                </h2>
                <p className="hire-modal-subtitle">
                  Get Matched with a Dedicated Expert Developer Within 24 Hours
                </p>

                {/* Stepper */}
                <div className="hire-stepper">
                  {[1, 2, 3].map((num, i) => (
                    <div key={num} className="hire-step-node-wrap">
                      <div
                        className={`hire-step-box ${
                          step === num
                            ? 'active'
                            : step > num
                            ? 'done'
                            : ''
                        }`}
                      >
                        {num}
                      </div>
                      {i < 2 && <div className="hire-step-line" />}
                    </div>
                  ))}
                </div>
              </div>

              {submitted ? (
                <div className="hire-success-box">
                  <CheckCircle2 size={48} color="#4361EE" />
                  <h3>Request Submitted!</h3>
                  <p>
                    Thank you, <strong>{form.name}</strong>. Your inquiry for{' '}
                    <strong>{form.role}</strong> has been sent to{' '}
                    <strong>softexpertcode@gmail.com</strong>. We will contact you
                    within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="hire-btn-primary"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  {step === 1 && (
                    <form onSubmit={handleStep1Next} className="hire-form">
                      <h3 className="hire-step-heading">Tell Us About Yourself</h3>

                      <label className="hire-label">
                        Name
                        <input
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Name*"
                          value={form.name}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              name: e.target.value.replace(/[^A-Za-z\s.'-]/g, ''),
                            })
                          }
                          className="hire-input"
                        />
                      </label>

                      <label className="hire-label">
                        Phone
                        <input
                          type="tel"
                          required
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="Phone* (digits only)"
                          value={form.phone}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              phone: e.target.value.replace(/[^\d+\-\s()]/g, ''),
                            })
                          }
                          className="hire-input"
                        />
                      </label>

                      <label className="hire-label">
                        Email
                        <input
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="Email*"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value.trimStart() })
                          }
                          className="hire-input"
                        />
                      </label>

                      {errorMsg && <p className="hire-error">{errorMsg}</p>}

                      <div className="hire-actions-right">
                        <button type="submit" className="hire-btn-primary">
                          NEXT →
                        </button>
                      </div>
                    </form>
                  )}

                  {step === 2 && (
                    <form onSubmit={handleStep2Next} className="hire-form">
                      <h3 className="hire-step-heading">What Are Your Requirements?</h3>

                      <label className="hire-label">
                        Which Role(s) Do You Need?
                        <select
                          value={form.role}
                          onChange={(e) => setForm({ ...form, role: e.target.value })}
                          className="hire-input"
                        >
                          {talentRoles.map((r) => (
                            <option key={r.num} value={r.title}>
                              {r.title}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="hire-label">
                        Project Type
                        <select
                          value={form.projectType}
                          onChange={(e) =>
                            setForm({ ...form, projectType: e.target.value })
                          }
                          className="hire-input"
                        >
                          <option value="Web Application">Web Application</option>
                          <option value="Mobile App (iOS & Android)">
                            Mobile App (iOS &amp; Android)
                          </option>
                          <option value="Custom Software / SaaS">
                            Custom Software / SaaS
                          </option>
                          <option value="AI & Automation">AI &amp; Automation</option>
                          <option value="UI/UX Design">UI/UX Design</option>
                          <option value="QA & Testing">QA &amp; Testing</option>
                        </select>
                      </label>

                      <label className="hire-label">
                        About Project
                        <textarea
                          rows={3}
                          required
                          placeholder="Tell us about your project..."
                          value={form.aboutProject}
                          onChange={(e) =>
                            setForm({ ...form, aboutProject: e.target.value })
                          }
                          className="hire-input hire-textarea"
                        />
                      </label>

                      {errorMsg && <p className="hire-error">{errorMsg}</p>}

                      <div className="hire-actions-between">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="hire-btn-back"
                        >
                          ← BACK
                        </button>
                        <button type="submit" className="hire-btn-primary">
                          NEXT →
                        </button>
                      </div>
                    </form>
                  )}

                  {step === 3 && (
                    <form onSubmit={handleSubmit} className="hire-form">
                      <h3 className="hire-step-heading">
                        Your Project Timeline &amp; Budget
                      </h3>

                      <label className="hire-label">
                        Date
                        <input
                          type="date"
                          min={new Date().toISOString().split('T')[0]}
                          value={form.startDate}
                          onChange={(e) =>
                            setForm({ ...form, startDate: e.target.value })
                          }
                          className="hire-input"
                        />
                      </label>

                      <label className="hire-label">
                        Project Duration
                        <select
                          value={form.duration}
                          onChange={(e) =>
                            setForm({ ...form, duration: e.target.value })
                          }
                          className="hire-input"
                        >
                          <option value="Less than 1 Month">Less than 1 Month</option>
                          <option value="1–3 Months">1–3 Months</option>
                          <option value="3–6 Months">3–6 Months</option>
                          <option value="6+ Months / Ongoing">
                            6+ Months / Ongoing
                          </option>
                        </select>
                      </label>

                      <label className="hire-label">
                        Budget Range
                        <select
                          value={form.budget}
                          onChange={(e) => setForm({ ...form, budget: e.target.value })}
                          className="hire-input"
                        >
                          <option value="Under $1,000">Under $1,000</option>
                          <option value="$1,000 – $3,000">$1,000 – $3,000</option>
                          <option value="$3,000 – $10,000">$3,000 – $10,000</option>
                          <option value="$10,000+">$10,000+</option>
                        </select>
                      </label>

                      {errorMsg && <p className="hire-error">{errorMsg}</p>}

                      <div className="hire-actions-between">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="hire-btn-back"
                        >
                          ← BACK
                        </button>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="hire-btn-primary"
                        >
                          {submitting ? (
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                              <Loader2 size={15} className="hire-spin" /> SENDING...
                            </span>
                          ) : (
                            'SUBMIT →'
                          )}
                        </button>
                      </div>
                    </form>
                  )}
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .talent-eyebrow {
          display: inline-block;
          font-size: 15px;
          font-weight: 600;
          color: #4DD9E5;
          margin-bottom: 10px;
        }
        .talent-heading {
          font-size: clamp(28px, 4vw, 44px);
          font-weight: 900;
          color: #ffffff;
          letter-spacing: -1px;
        }
        .talent-carousel-shell {
          position: relative;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .talent-arrow-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid rgba(77, 217, 229, 0.3);
          background: rgba(255, 255, 255, 0.08);
          color: #4DD9E5;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: background-color 0.25s ease, transform 0.25s ease, border-color 0.25s ease;
        }
        .talent-arrow-btn:hover {
          background: linear-gradient(135deg, #4361EE, #4DD9E5);
          color: #ffffff;
          border-color: transparent;
          transform: scale(1.08);
        }
        .talent-cards-grid {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 28px;
        }
        .talent-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 250px;
          padding: 16px 12px;
        }
        .talent-card-top {
          position: relative;
          padding-top: 14px;
          margin-bottom: 24px;
        }
        .talent-bg-num {
          position: absolute;
          top: -12px;
          left: -4px;
          font-size: 64px;
          font-weight: 900;
          line-height: 1;
          color: rgba(77, 217, 229, 0.22);
          user-select: none;
          pointer-events: none;
        }
        .talent-role-title {
          position: relative;
          font-size: 20px;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.25;
        }
        .talent-role-desc {
          font-size: 14px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.72);
          margin-bottom: 24px;
          flex: 1;
        }
        .talent-learn-btn {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          background: transparent;
          border: none;
          color: #ffffff;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          padding: 0;
          font-family: inherit;
          transition: color 0.25s ease;
        }
        .talent-learn-line {
          width: 32px;
          height: 1.5px;
          background: rgba(255, 255, 255, 0.8);
          transition: width 0.25s ease, background-color 0.25s ease;
        }
        .talent-learn-btn:hover {
          color: #4DD9E5;
        }
        .talent-learn-btn:hover .talent-learn-line {
          width: 44px;
          background: #4DD9E5;
        }

        /* Modal */
        .hire-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(4, 8, 20, 0.78);
          backdrop-filter: blur(6px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .hire-modal-card {
          position: relative;
          width: 100%;
          max-width: 460px;
          max-height: 90vh;
          overflow-y: auto;
          background: #ffffff;
          color: #0f172a;
          border-radius: 14px;
          padding: 32px 30px 28px;
          box-shadow: 0 28px 80px rgba(0, 0, 0, 0.5);
        }
        .hire-modal-close {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: none;
          background: transparent;
          color: #475569;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hire-modal-close:hover {
          background: #f1f5f9;
          color: #0f172a;
        }
        .hire-modal-header {
          text-align: center;
          margin-bottom: 22px;
        }
        .hire-modal-title {
          font-size: 22px;
          font-weight: 900;
          color: #0d1b3e;
          letter-spacing: -0.4px;
          margin-bottom: 6px;
        }
        .hire-modal-subtitle {
          font-size: 13px;
          color: #64748b;
          margin-bottom: 18px;
        }
        .hire-stepper {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hire-step-node-wrap {
          display: flex;
          align-items: center;
        }
        .hire-step-box {
          width: 32px;
          height: 32px;
          border-radius: 6px;
          border: 1.5px solid #4DD9E5;
          color: #4361EE;
          font-size: 13px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #ffffff;
        }
        .hire-step-box.active {
          background: linear-gradient(135deg, #4361EE, #4DD9E5);
          border-color: transparent;
          color: #ffffff;
        }
        .hire-step-box.done {
          background: rgba(67, 97, 238, 0.14);
          border-color: #4361EE;
          color: #4361EE;
        }
        .hire-step-line {
          width: 68px;
          height: 1.5px;
          background: #cbd5e1;
        }
        .hire-step-heading {
          font-size: 16px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 14px;
        }
        .hire-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .hire-label {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
          color: #334155;
        }
        .hire-input {
          width: 100%;
          padding: 10px 12px;
          border-radius: 6px;
          border: 1px solid #94a3b8;
          font-size: 14px;
          color: #0f172a;
          background: #ffffff;
          font-family: inherit;
          outline: none;
        }
        .hire-input:focus {
          border-color: #4361EE;
          box-shadow: 0 0 0 3px rgba(67, 97, 238, 0.14);
        }
        .hire-input:-webkit-autofill,
        .hire-input:-webkit-autofill:hover,
        .hire-input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px #ffffff inset;
          -webkit-text-fill-color: #0f172a;
        }
        .hire-textarea {
          resize: vertical;
        }
        .hire-error {
          font-size: 13px;
          color: #dc2626;
          font-weight: 500;
        }
        .hire-actions-right {
          display: flex;
          justify-content: flex-end;
          margin-top: 6px;
        }
        .hire-actions-between {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-top: 6px;
        }
        .hire-btn-primary {
          padding: 11px 28px;
          border-radius: 6px;
          border: none;
          background: linear-gradient(135deg, #4361EE 0%, #4DD9E5 100%);
          color: #ffffff;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          letter-spacing: 0.5px;
          transition: transform 0.2s ease, opacity 0.2s ease;
        }
        .hire-btn-primary:hover:not(:disabled) {
          transform: translateY(-1px);
        }
        .hire-btn-primary:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .hire-btn-back {
          padding: 11px 20px;
          border-radius: 6px;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          color: #334155;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
        }
        .hire-btn-back:hover {
          background: #f1f5f9;
        }
        .hire-success-box {
          text-align: center;
          padding: 16px 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }
        .hire-success-box h3 {
          font-size: 20px;
          font-weight: 800;
          color: #0d1b3e;
        }
        .hire-success-box p {
          font-size: 14px;
          color: #475569;
          line-height: 1.6;
        }
        .hire-spin {
          animation: hireSpin 1s linear infinite;
        }
        @keyframes hireSpin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 1024px) {
          .talent-cards-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 620px) {
          .talent-cards-grid {
            grid-template-columns: 1fr;
          }
          .hire-step-line {
            width: 40px;
          }
        }
      `}</style>
    </section>
  );
}
