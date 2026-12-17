import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../context/useAuth';
import getApiErrorMessage from '../utils/getApiErrorMessage';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const user = await login(form);
      navigate(user.role?.trim() === 'client' ? '/dashboard' : '/admin');
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Please check your email and password.'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-photo auth-photo-login">
        <span className="photo-caption">A QUIETER WAY TO GET AWAY</span>
      </div>
      <section className="auth-panel">
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Good to have<br /><em>you back.</em></h1>
        <p className="auth-intro">Sign in to pick up where your next trip begins.</p>

        <form className="form-stack" onSubmit={handleSubmit}>
          {error && <p className="form-error" role="alert">{error}</p>}
          <label className="field">
            <span>Email address</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={form.email}
              onChange={updateField}
              required
            />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              value={form.password}
              onChange={updateField}
              required
            />
          </label>
          <button className="button button-dark submit-button" type="submit" disabled={submitting}>
            {submitting ? 'Signing you in…' : 'Sign in'} <ArrowUpRight size={16} />
          </button>
        </form>

        <p className="auth-switch">New around here? <Link to="/register">Create an account</Link></p>
      </section>
    </main>
  );
}
