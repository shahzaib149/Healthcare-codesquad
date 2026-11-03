'use server';

import { addLead } from '../../lib/store';
import { isValidPhone } from '../../lib/phone';
import { AUDIT_STEPS } from '../../lib/audit';

const clip = (v, n) => String(v || '').trim().slice(0, n);

// Which page a lead came from, shown as its Source in the dashboard. Only known
// pages get their own label, so a forged value can't put arbitrary text there.
const SOURCES = { '/': 'Healthcare inquiry form', '/aesthetics': 'Aesthetics page', '/clinics': 'Clinics page', '/contact': 'Healthcare inquiry form' };

// Public form: no login, so validate everything and keep it small.
// Returns { ok: true } or { error }.
export async function submitInquiryAction(_prev, formData) {
  // Honeypot: real visitors never see or fill the "website" field.
  if (clip(formData.get('website'), 200)) return { ok: true };

  const name = clip(formData.get('name'), 120);
  const email = clip(formData.get('email'), 200);
  // Not clipped: an over-long number should fail validation, not be silently cut.
  const phone = String(formData.get('phone') || '').trim();
  const business = clip(formData.get('business'), 80);
  const message = clip(formData.get('message'), 4000);

  if (!name) return { error: 'Please enter your name.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter a valid email address.' };
  if (!business) return { error: 'Please enter your practice or business name.' };
  if (!phone) return { error: 'Please enter your phone number.' };
  if (!isValidPhone(phone)) return { error: 'Please enter a valid phone number, e.g. (941) 555-0100.' };

  try {
    const source = SOURCES[clip(formData.get('page'), 40)] || 'Healthcare inquiry form';
    await addLead({ name, email, source, payload: { phone, business, message } });
  } catch (e) {
    console.error('[inquiry] saving lead failed:', e);
    return { error: 'Sorry, your inquiry could not be sent right now. Please email info@codesquad.ai or call +1 (307) 396-4945.' };
  }
  return { ok: true };
}

// Multi-step Growth & Booking Audit (the /contact page). Answers arrive as
// a_<stepId> fields and are checked against the allowed options, so a forged
// value can't put arbitrary text in the dashboard. Returns { ok: true } or { error }.
export async function submitAuditAction(_prev, formData) {
  if (clip(formData.get('website'), 200)) return { ok: true };

  const answers = {};
  const tags = [];
  for (const step of AUDIT_STEPS) {
    let value = clip(formData.get(`a_${step.id}`), step.other?.maxLength || 120);
    if (!value) return { error: 'Please go back and answer every question.' };
    if (!step.options.includes(value)) {
      // Only the "other" free-text answer may fall outside the listed options.
      if (!step.other || formData.get(`o_${step.id}`) !== '1') return { error: 'Please go back and answer every question.' };
    }
    answers[step.id] = value;
    if (step.tags?.[value]) tags.push(step.tags[value]);
  }

  const name = clip(formData.get('name'), 120);
  const business = clip(formData.get('business'), 80);
  const email = clip(formData.get('email'), 200);
  const phone = String(formData.get('phone') || '').trim();
  const website = clip(formData.get('websiteOrInstagram'), 200);

  if (!name) return { error: 'Please enter your name.' };
  if (!business) return { error: 'Please enter your business name.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter a valid email address.' };
  if (!isValidPhone(phone)) return { error: 'Please enter a valid phone number, e.g. (941) 555-0100.' };

  try {
    const source = SOURCES[clip(formData.get('page'), 40)] || 'Healthcare inquiry form';
    await addLead({ name, email, source, payload: { phone, business, website, audit: answers, tags } });
  } catch (e) {
    console.error('[audit] saving lead failed:', e);
    return { error: 'Sorry, your audit request could not be sent right now. Please email info@codesquad.ai or call +1 (307) 396-4945.' };
  }
  return { ok: true };
}
