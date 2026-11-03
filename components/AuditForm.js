'use client';
import { useEffect, useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { submitAuditAction } from '../app/inquiry/actions';
import { AUDIT_STEPS } from '../lib/audit';

const BOOKING_URL = 'https://calendly.com/code_squad/30min';
const TOTAL = AUDIT_STEPS.length;

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="ds-btn if-submit" disabled={pending} aria-disabled={pending}>
      {pending ? <><span className="if-spinner" aria-hidden="true" />Sending…</> : 'Request My Free Audit →'}
    </button>
  );
}

// Multi-step "Free Business Growth & Booking Audit". Steps 0..6 are questions,
// step 7 is the contact form. Answers are kept in state and posted as hidden fields.
export default function AuditForm({ page = '/contact' }) {
  const [state, formAction] = useFormState(submitAuditAction, {});
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [other, setOther] = useState('');
  const [contact, setContact] = useState({ name: '', business: '', email: '', phone: '', websiteOrInstagram: '' });
  const headRef = useRef(null);
  const errRef = useRef(null);
  const okRef = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    headRef.current?.focus();
  }, [step]);
  useEffect(() => {
    if (state?.error) errRef.current?.focus();
    if (state?.ok) okRef.current?.focus();
  }, [state]);

  if (state?.ok) {
    return (
      <div className="if-done" role="status">
        <span className="if-done-mark" aria-hidden="true">✓</span>
        <h3 className="ds-h3" tabIndex={-1} ref={okRef}>Your Growth Audit Request Is In!</h3>
        <p>Thanks for sharing your business details. The CodeSquad team will review your answers and reach out to discuss where you may be missing leads, bookings, or growth opportunities.</p>
        <p>Want to discuss your results sooner? Schedule your free consultation.</p>
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="ds-btn">Book a Free Call</a>
      </div>
    );
  }

  const choose = (id, value, isOther = false) => {
    setAnswers((a) => ({ ...a, [id]: value, [`${id}__other`]: isOther }));
    setStep((s) => s + 1);
  };
  const setField = (k) => (e) => setContact((c) => ({ ...c, [k]: e.target.value }));

  const q = AUDIT_STEPS[step];
  const hidden = AUDIT_STEPS.flatMap((s) => [
    <input key={s.id} type="hidden" name={`a_${s.id}`} value={answers[s.id] || ''} />,
    answers[`${s.id}__other`] ? <input key={`${s.id}-o`} type="hidden" name={`o_${s.id}`} value="1" /> : null,
  ]);

  return (
    <form className="if-form af-form" action={formAction} noValidate>
      {hidden}
      <input type="hidden" name="page" value={page} />
      <div className="if-hp" aria-hidden="true">
        <label htmlFor="af-website">Website</label>
        <input type="text" id="af-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {q ? (
        <fieldset className="af-step">
          <div className="af-progress" aria-hidden="true"><span style={{ width: `${((step + 1) / TOTAL) * 100}%` }} /></div>
          <p className="af-count">Question {step + 1} of {TOTAL}</p>
          <legend className="af-q" tabIndex={-1} ref={headRef}>{q.question}</legend>
          <div className="af-options">
            {q.options.map((opt) => (
              <button
                key={opt}
                type="button"
                className={`af-opt${answers[q.id] === opt ? ' is-selected' : ''}`}
                aria-pressed={answers[q.id] === opt}
                onClick={() => choose(q.id, opt)}
              >{opt}</button>
            ))}
          </div>
          {q.other ? (
            <div className="af-other">
              <label className="ds-label" htmlFor="af-other">{q.other.label}</label>
              <input
                className="ds-input" id="af-other" type="text" maxLength={q.other.maxLength}
                value={other} onChange={(e) => setOther(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (other.trim()) choose(q.id, other.trim(), true); } }}
                placeholder="Type yours"
              />
              {other.trim() ? (
                <button type="button" className="ds-btn af-continue" onClick={() => choose(q.id, other.trim(), true)}>Continue</button>
              ) : null}
            </div>
          ) : null}
          {step > 0 ? <button type="button" className="af-back" onClick={() => setStep(step - 1)}>← Back</button> : null}
        </fieldset>
      ) : (
        <fieldset className="af-step">
          <legend className="af-q" tabIndex={-1} ref={headRef}>Contact Information</legend>
          {state?.error ? (
            <div className="if-err" role="alert" tabIndex={-1} ref={errRef}>{state.error}</div>
          ) : null}
          <div className="if-field">
            <label className="ds-label" htmlFor="af-name">Full Name</label>
            <input className="ds-input" id="af-name" name="name" type="text" autoComplete="name" maxLength={120} placeholder="Jane Smith" value={contact.name} onChange={setField('name')} required />
          </div>
          <div className="if-field">
            <label className="ds-label" htmlFor="af-business">Business Name</label>
            <input className="ds-input" id="af-business" name="business" type="text" autoComplete="organization" maxLength={80} placeholder="Your business" value={contact.business} onChange={setField('business')} required />
          </div>
          <div className="if-row">
            <div className="if-field">
              <label className="ds-label" htmlFor="af-email">Business Email</label>
              <input className="ds-input" id="af-email" name="email" type="email" autoComplete="email" inputMode="email" maxLength={200} placeholder="jane@yourbusiness.com" value={contact.email} onChange={setField('email')} required />
            </div>
            <div className="if-field">
              <label className="ds-label" htmlFor="af-phone">Phone Number</label>
              <input className="ds-input" id="af-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={40} placeholder="(941) 555-0100" value={contact.phone} onChange={setField('phone')} required />
            </div>
          </div>
          <div className="if-field">
            <label className="ds-label" htmlFor="af-site">Business Website or Instagram Profile <span className="if-opt">(optional)</span></label>
            <input className="ds-input" id="af-site" name="websiteOrInstagram" type="text" maxLength={200} placeholder="yourbusiness.com or @yourbusiness" value={contact.websiteOrInstagram} onChange={setField('websiteOrInstagram')} />
          </div>
          <p className="af-notice">By submitting, you agree that CodeSquad may contact you about your audit request by phone or email.</p>
          <div className="if-actions">
            <Submit />
            <button type="button" className="af-back" onClick={() => setStep(TOTAL - 1)}>← Back</button>
          </div>
        </fieldset>
      )}
    </form>
  );
}
