import { ArrowUpRight, Check, Mail, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import api from '../api';
import getApiErrorMessage from '../utils/getApiErrorMessage';

const emptyForm = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSending(true);

    try {
      await api.post('/contact', form);
      setSent(true);
      setForm(emptyForm);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Your message could not be sent. Please try again.'));
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="contact-page">
      <section className="contact-intro">
        <p className="eyebrow">WE’RE HERE TO HELP</p>
        <h1>Let’s make your<br /><em>stay feel easy.</em></h1>
        <p className="body-copy">
          Have a question or a special request? Leave us a note and a member
          of our team will get back to you.
        </p>
        <div className="contact-details">
          <div><MapPin size={17} /><span>Agadir, Morocco</span></div>
          <div><Mail size={17} /><span>We’ll reply to your email</span></div>
        </div>
        <span className="contact-index">A GOOD CONVERSATION CAN START ANYWHERE.</span>
      </section>

      <section className="contact-form-card" aria-labelledby="contact-form-title">
        <div className="contact-form-heading">
          <p className="eyebrow">A NOTE TO OUR TEAM</p>
          <h2 id="contact-form-title">How can we help?</h2>
        </div>

        {sent ? (
          <div className="form-success" role="status" aria-live="polite">
            <span className="success-icon"><Check size={20} /></span>
            <h3>Thanks for getting in touch.</h3>
            <p>Your message is with our team. We’ll reply to the email you shared.</p>
            <button className="text-link text-button" type="button" onClick={() => setSent(false)}>
              Send another message <ArrowUpRight size={16} />
            </button>
          </div>
        ) : (
          <form className="form-stack" onSubmit={handleSubmit}>
            {error && <p className="form-error" role="alert">{error}</p>}
            <label className="field">
              <span>Your name</span>
              <input
                autoComplete="name"
                name="name"
                value={form.name}
                onChange={updateField}
                maxLength={120}
                required
              />
            </label>
            <label className="field">
              <span>Email address</span>
              <input
                type="email"
                autoComplete="email"
                name="email"
                value={form.email}
                onChange={updateField}
                maxLength={255}
                required
              />
            </label>
            <label className="field">
              <span>Your message</span>
              <textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={updateField}
                minLength={10}
                maxLength={3000}
                placeholder="Tell us a little about what you need…"
                required
              />
            </label>
            <button className="button button-dark submit-button" type="submit" disabled={sending}>
              {sending ? 'Sending your note…' : 'Send your note'}
              <Send size={16} />
            </button>
            <p className="form-footnote">We’ll only use your details to reply to your message.</p>
          </form>
        )}
      </section>
    </main>
  );
}
