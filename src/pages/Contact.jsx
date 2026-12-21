import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, Check } from 'lucide-react';
import { apiFetch } from '../services/api';
import './Contact.css';

const TOPICS = [
  'Order Inquiry',
  'Sizing & Fit Advice',
  'Product & Body Glue Questions',
  'Delivery & Returns',
  'General Inquiry',
];

function Contact() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [orderNumber, setOrderNumber] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) return;
    setErrorMsg('');
    setSubmitting(true);
    try {
      await apiFetch('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          topic,
          orderNumber: orderNumber.trim() || null,
          message: message.trim(),
        }),
      });
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err.message || 'Unable to send inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setTopic(TOPICS[0]);
    setOrderNumber('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <main className="contact-page">
      <header className="contact-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Contact Us</span>
          </nav>
          <h1 className="contact-title">Contact Us</h1>
          <p className="contact-subcopy">
            Reach out to our client concierge for sizing advice, order
            inquiries, or styling assistance.
          </p>
        </div>
      </header>

      <div className="container contact-body">
        <div className="contact-layout">
          {/* Left Column: Direct Channels */}
          <div className="contact-channels-col">
            <h2 className="contact-col-heading">Direct Channels</h2>

            <div className="contact-channels-list">
              <a
                href="https://wa.me/2348119038735"
                target="_blank"
                rel="noreferrer"
                className="channel-card"
              >
                <div className="channel-top">
                  <span className="channel-label">WhatsApp Concierge</span>
                  <MessageCircle size={17} strokeWidth={1.4} />
                </div>
                <p className="channel-value">+234 811 903 8735</p>
                <span className="channel-cta">
                  Chat on WhatsApp <ArrowRight size={13} strokeWidth={1.5} />
                </span>
              </a>

              <a
                href="https://instagram.com/shopjoyafricana"
                target="_blank"
                rel="noreferrer"
                className="channel-card"
              >
                <div className="channel-top">
                  <span className="channel-label">Instagram</span>
                </div>
                <p className="channel-value">@shopjoyafricana</p>
                <span className="channel-cta">
                  Follow &amp; Message <ArrowRight size={13} strokeWidth={1.5} />
                </span>
              </a>

              <a
                href="https://tiktok.com/@joyafricanaluxury"
                target="_blank"
                rel="noreferrer"
                className="channel-card"
              >
                <div className="channel-top">
                  <span className="channel-label">TikTok</span>
                </div>
                <p className="channel-value">@joyafricanaluxury</p>
                <span className="channel-cta">
                  Watch &amp; Connect <ArrowRight size={13} strokeWidth={1.5} />
                </span>
              </a>
            </div>

            <div className="contact-faq-prompt">
              <span>Looking for quick answers?</span>{' '}
              <Link to="/faqs" className="contact-faq-link">
                Browse our FAQs &rarr;
              </Link>
            </div>
          </div>

          {/* Right Column: Send a Message Form */}
          <div className="contact-form-col">
            <div className="contact-form-card">
              <h2 className="contact-col-heading">Send a Message</h2>

              {submitted ? (
                <div className="contact-success-state">
                  <div className="contact-success-icon" aria-hidden="true">
                    <Check size={20} strokeWidth={1.6} />
                  </div>
                  <h3>Message Sent</h3>
                  <p>
                    We&apos;ll get back to you shortly. Thank you for reaching out
                    to Joy Africana Luxury.
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={handleReset}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  {errorMsg && (
                    <p
                      role="alert"
                      style={{
                        fontSize: '12px',
                        padding: '10px 12px',
                        backgroundColor: '#FDF2F5',
                        border: '1px solid #D47A98',
                        color: '#B42352',
                      }}
                    >
                      {errorMsg}
                    </p>
                  )}
                  <div className="contact-field">
                    <label htmlFor="cnt-name">Full Name *</label>
                    <input
                      id="cnt-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Adaora Okafor"
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="cnt-email">Email Address *</label>
                    <input
                      id="cnt-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="adaora@example.com"
                    />
                  </div>

                  <div className="contact-field-row">
                    <div className="contact-field">
                      <label htmlFor="cnt-topic">Topic</label>
                      <select
                        id="cnt-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                      >
                        {TOPICS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="contact-field">
                      <label htmlFor="cnt-order">Order Number (Optional)</label>
                      <input
                        id="cnt-order"
                        type="text"
                        value={orderNumber}
                        onChange={(e) => setOrderNumber(e.target.value)}
                        placeholder="#JAL-2026-XXXX"
                      />
                    </div>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="cnt-message">Message *</label>
                    <textarea
                      id="cnt-message"
                      rows="5"
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we assist you today?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary contact-submit-btn"
                    disabled={submitting}
                  >
                    {submitting ? 'Sending…' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Contact;
