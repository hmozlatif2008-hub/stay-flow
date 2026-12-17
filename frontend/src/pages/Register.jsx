import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../context/useAuth';
import getApiErrorMessage from '../utils/getApiErrorMessage';

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  password: '',
  password_confirmation: '',
};

export default function Register() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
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
      await register(form);
      navigate('/dashboard');
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Your account could not be created. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page auth-page-register">
      <div className="auth-photo auth-photo-register">
        <span className="photo-caption">MAKE ROOM FOR A CHANGE OF SCENE</span>
      </div>
      <section className="auth-panel">
        <p className="eyebrow">A PLACE FOR YOUR NEXT STAY</p>
        <h1>Make yourself<br /><em>at home.</em></h1>
        <p className="auth-intro">Create an account to keep your plans in one place.</p>

        <form className="form-stack" onSubmit={handleSubmit}>
          {error && <p className="form-error" role="alert">{error}</p>}
          <label className="field">
            <span>Full name</span>
            <input
              name="name"
              autoComplete="name"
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
              name="email"
              autoComplete="email"
              value={form.email}
              onChange={updateField}
              required
            />
          </label>
          <label className="field">
            <span>Phone <small>Optional</small></span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              value={form.phone}
              onChange={updateField}
            />
          </label>
          <div className="form-two-column">
            <label className="field">
              <span>Password</span>
              <input
                type="password"
                name="password"
                autoComplete="new-password"
                value={form.password}
                onChange={updateField}
                minLength={8}
                required
              />
            </label>
            <label className="field">
              <span>Confirm password</span>
              <input
                type="password"
                name="password_confirmation"
                autoComplete="new-password"
                value={form.password_confirmation}
                onChange={updateField}
                minLength={8}
                required
              />
            </label>
          </div>
          <button className="button button-dark submit-button" type="submit" disabled={submitting}>
            {submitting ? 'Creating your account…' : 'Create account'} <ArrowUpRight size={16} />
          </button>
        </form>

        <p className="auth-switch">Already a member? <Link to="/login">Sign in</Link></p>
      </section>
    </main>
  );
}
