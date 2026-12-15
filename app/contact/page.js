import AuditForm from '../../components/AuditForm';
import '../../components/inquiry-form.css';
import '../../components/audit-form.css';
import './contact.css';

export const metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact Us | CodeSquad',
  description: 'Get in touch with CodeSquad. Send an inquiry, call, email or book a free consultation. We usually reply within one business day.',
};

export default function ContactPage() {
  return (
    <main id="top">
      <section className="ct-hero" aria-labelledby="ct-title">
        <div className="ds-container ct-grid">
          <div className="ct-copy">
            <span className="ds-eyebrow">Free Business Growth &amp; Booking Audit</span>
            <h1 id="ct-title" className="ds-h1">Are you losing potential clients without knowing it?</h1>
            <p className="ds-lead">Getting inquiries is different from turning them into booked appointments. Answer 7 quick questions and we&rsquo;ll show you where leads slip away.</p>

            <ul className="ct-details">
              <li><span className="ct-label">Call</span><a href="tel:+13073964945">+1 (307) 396-4945</a></li>
              <li><span className="ct-label">Email</span><a href="mailto:info@codesquad.ai">info@codesquad.ai</a></li>
              <li><span className="ct-label">Book</span><a href="https://calendly.com/code_squad/30min" target="_blank" rel="noopener noreferrer">Free 30-minute consultation →</a></li>
            </ul>
          </div>

          <div className="if-card ct-card">
            <AuditForm page="/contact" />
          </div>
        </div>
      </section>
    </main>
  );
}
