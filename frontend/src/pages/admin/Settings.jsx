import { UserRound } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../../context/useAuth';
import {
  defaultDashboardSettings,
  readDashboardSettings,
  saveDashboardSettings,
} from '../../utils/dashboardSettings';
import AdminHeading from './AdminHeading';

export default function SettingsPage() {
  const { user } = useAuth();
  const [settings, setSettings] = useState(readDashboardSettings);
  const [saved, setSaved] = useState(false);

  function updateSetting(event) {
    const { checked, name } = event.target;

    setSettings((currentSettings) => ({
      ...currentSettings,
      [name]: checked,
    }));
    setSaved(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    saveDashboardSettings(settings);
    setSaved(true);
  }

  function restoreDefaults() {
    setSettings({ ...defaultDashboardSettings });
    setSaved(false);
  }

  const role = user?.role?.trim().replaceAll('_', ' ') ?? 'Team member';

  return (
    <>
      <AdminHeading eyebrow="MAKE IT YOURS" title={<>Settings<em>.</em></>} />
      <p className="settings-intro">
        Manage your account details and choose what appears on your dashboard.
      </p>

      <div className="settings-page">
        <section className="settings-profile" aria-labelledby="settings-account-title">
          <span className="settings-profile-icon"><UserRound size={22} aria-hidden="true" /></span>
          <p className="eyebrow">SIGNED IN AS</p>
          <h2 id="settings-account-title">{user?.name ?? 'STAYFLOW team member'}</h2>
          <a className="settings-profile-email" href={`mailto:${user?.email ?? ''}`}>
            {user?.email ?? 'No email address'}
          </a>
          <span className="settings-role">{role}</span>
          <p className="settings-profile-note">
            Your account details come from your sign-in profile.
          </p>
          <Link className="settings-profile-link" to="/profile-settings">
            Edit profile details <span aria-hidden="true">→</span>
          </Link>
        </section>

        <form className="admin-panel settings-panel settings-form" onSubmit={handleSubmit}>
          <div className="settings-panel-heading">
            <p className="eyebrow">DASHBOARD DISPLAY</p>
            <h2>Make it comfortable</h2>
            <p>These choices change the overview for this browser.</p>
          </div>

          <label className="setting-row">
            <span>
              <strong>Compact statistics</strong>
              <small>Reduce card height and spacing on the overview.</small>
            </span>
            <input
              className="setting-toggle"
              type="checkbox"
              name="compactStats"
              checked={settings.compactStats}
              onChange={updateSetting}
            />
          </label>

          <label className="setting-row">
            <span>
              <strong>Recent reservations</strong>
              <small>Keep the latest guest requests on the overview.</small>
            </span>
            <input
              className="setting-toggle"
              type="checkbox"
              name="showRecentReservations"
              checked={settings.showRecentReservations}
              onChange={updateSetting}
            />
          </label>

          <label className="setting-row">
            <span>
              <strong>Prioritize pending requests</strong>
              <small>Move requests waiting for review to the top of the recent list.</small>
            </span>
            <input
              className="setting-toggle"
              type="checkbox"
              name="prioritizePendingReservations"
              checked={settings.prioritizePendingReservations}
              onChange={updateSetting}
            />
          </label>

          <div className="settings-form-footer">
            <p className="settings-saved" role="status">
              {saved ? 'Your settings have been saved.' : 'Save your changes to apply them.'}
            </p>
            <div className="settings-form-actions">
              <button className="settings-reset" type="button" onClick={restoreDefaults}>
                Restore defaults
              </button>
              <button className="button button-dark" type="submit">Save settings</button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
