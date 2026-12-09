import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const EMAILJS_CONFIG = {
  PUBLIC_KEY: "AEsAC3UstlEZRZPAS",
  SERVICE_ID: "service_v4kcdkg",
  TEMPLATE_ID: "template_t98woo3",
  TO_EMAIL: "chheangsamnang.wu@gmail.com",
};

export const OPEN_MESSAGE_POPUP_EVENT = 'open-message-popup';

export default function MessagePopup() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const firstFieldRef = useRef(null);

  useEffect(() => {
    const handleOpen = () => {
      setStatus('idle');
      setOpen(true);
      setMinimized(false);
    };
    window.addEventListener(OPEN_MESSAGE_POPUP_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_MESSAGE_POPUP_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
  }, []);

  // Escape closes the popup, and the first field receives focus when it opens
  // so keyboard users land inside the form instead of at the top of the page.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    const frame = requestAnimationFrame(() => firstFieldRef.current?.focus());

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      cancelAnimationFrame(frame);
    };
  }, [open]);

  if (!open) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    const templateParams = {
      to_email: EMAILJS_CONFIG.TO_EMAIL,
      from_name: form.name,
      from_email: form.email,
      message: form.message,
    };

    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams
      );

      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch (error) {
      console.error('Email send failed:', error?.text || error?.message || error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <div
      className={`message-popup${minimized ? ' is-minimized' : ''}`}
      role="dialog"
      aria-labelledby="message-popup-title"
    >
      <div className="message-popup-header">
        <span id="message-popup-title">Send Me a Message</span>
        <div className="message-popup-controls">
          <button
            type="button"
            aria-label={minimized ? 'Expand' : 'Minimize'}
            onClick={() => setMinimized((v) => !v)}
          >
            <i className={`bi ${minimized ? 'bi-chevron-up' : 'bi-dash-lg'}`} aria-hidden="true"></i>
          </button>
          <button type="button" aria-label="Close" onClick={() => setOpen(false)}>
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      {!minimized && (
        <form className="message-popup-body" onSubmit={handleSubmit}>
          <label htmlFor="popup-name">Full Name</label>
          <input
            ref={firstFieldRef}
            id="popup-name"
            name="name"
            type="text"
            placeholder="Your full name"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="popup-email">Email Address</label>
          <input
            id="popup-email"
            name="email"
            type="email"
            placeholder="your.email@example.com"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="popup-message">Message</label>
          <textarea
            id="popup-message"
            name="message"
            rows="4"
            placeholder="Tell me about your project..."
            value={form.message}
            onChange={handleChange}
            required
          ></textarea>

          <div aria-live="polite">
            {status === 'sent' && (
              <p className="message-popup-status message-popup-status-sent">
                <i className="bi bi-check-circle" aria-hidden="true"></i> Message sent — thank you!
              </p>
            )}

            {status === 'error' && (
              <p className="message-popup-status message-popup-status-error">
                <i className="bi bi-exclamation-circle" aria-hidden="true"></i> Failed to send. Please try again later.
              </p>
            )}
          </div>

          <button
            type="submit"
            className="message-popup-send"
            disabled={status === 'loading' || status === 'sent'}
          >
            {status === 'loading' ? (
              <>Sending <i className="bi bi-hourglass-split" aria-hidden="true"></i></>
            ) : status === 'sent' ? (
              <>Sent <i className="bi bi-check-circle" aria-hidden="true"></i></>
            ) : (
              <>Send Message <i className="bi bi-arrow-right" aria-hidden="true"></i></>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
