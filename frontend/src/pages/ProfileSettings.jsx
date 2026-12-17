import { ArrowLeft, Check, Save, UserRound } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../context/useAuth';
import getApiErrorMessage from '../utils/getApiErrorMessage';

export default function ProfileSettings() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const role = user?.role?.trim().replaceAll('_', ' ') ?? 'account';

  function updateField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setSaved(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSaved(false);
    setSaving(true);

    try {
      await updateProfile({
        ...form,
        phone: form.phone.trim() || null,
      });
      setSaved(true);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Your profile could not be saved.'));
    } finally {
      setSaving(false);
    }
  }

  const backLink = role === 'client' ? '/my-bookings' : '/admin';

  return (
    <main className="account-page profile-settings-page">
      <Link className="back-link" to={backLink}>
        <ArrowLeft size={16} aria-hidden="true" /> Back to your account
      </Link>

      <header className="account-heading profile-settings-heading">
        <div>
          <p className="eyebrow">YOUR STAYFLOW ACCOUNT</p>
          <h1>Profile <em>settings.</em></h1>
          <p>Keep your contact details up to date.</p>
        </div>
        <span className="profile-role-badge">{role}</span>
      </header>

      <div className="profile-settings-layout">
        <form className="profile-settings-card" onSubmit={handleSubmit}>
          <div className="profile-settings-card-heading">
            <span className="profile-settings-icon">
              <UserRound size={19} aria-hidden="true" />
            </span>
            <div>
              <p className="eyebrow">PERSONAL DETAILS</p>
              <h2>Your profile</h2>
            </div>
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="form-stack">
            <label className="field">
              <span>Full name</span>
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
              <span>Phone number <small>Optional</small></span>
              <input
                type="tel"
                autoComplete="tel"
                name="phone"
                value={form.phone}
                onChange={updateField}
                maxLength={30}
              />
            </label>
          </div>

          <div className="profile-settings-actions">
            <p className="profile-settings-status" role="status">
              {saved && <><Check size={15} aria-hidden="true" /> Profile saved.</>}
            </p>
            <button className="button button-dark" type="submit" disabled={saving}>
              <Save size={16} aria-hidden="true" />
              {saving ? 'Saving…' : 'Save profile'}
            </button>
          </div>
        </form>

        <aside className="profile-settings-note">
          <p className="eyebrow">A SMALL NOTE</p>
          <h2>Your details, kept current.</h2>
          <p>
            We use your name, email and phone number to manage stays and contact
            you about your account.
          </p>
        </aside>
      </div>
    </main>
  );
}
