import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Compass,
  LayoutDashboard,
  UserRound,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import api from '../api';
import useAuth from '../context/useAuth';
import getApiErrorMessage from '../utils/getApiErrorMessage';

function formatDate(value) {
  const [year, month, day] = value.slice(0, 10).split('-').map(Number);

  return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function ClientDashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    api.get('/my-dashboard')
      .then(({ data }) => {
        if (active) setSummary(data);
      })
      .catch((requestError) => {
        if (active) {
          setError(getApiErrorMessage(requestError, 'Your dashboard could not be loaded.'));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const firstName = user?.name?.trim().split(/\s+/)[0] ?? 'there';
  const latestReservations = summary?.latest ?? [];

  return (
    <main className="client-dashboard-layout">
      <aside className="client-dashboard-sidebar">
        <p className="eyebrow">YOUR ACCOUNT</p>
        <nav aria-label="Client dashboard navigation">
          <NavLink end to="/dashboard"><LayoutDashboard size={17} /> Overview</NavLink>
          <NavLink to="/my-bookings"><CalendarDays size={17} /> My stays</NavLink>
          <NavLink to="/rooms"><Compass size={17} /> Find a room</NavLink>
          <NavLink to="/profile-settings"><UserRound size={17} /> Profile</NavLink>
        </nav>
      </aside>

      <section className="client-dashboard-main">
        <div className="account-page client-dashboard">
          <header className="client-dashboard-heading">
            <div>
              <p className="eyebrow">YOUR STAYFLOW ACCOUNT</p>
              <h1>Welcome back, <em>{firstName}.</em></h1>
              <p>Keep track of your plans and get ready for your next stay.</p>
            </div>
            <Link className="button button-dark" to="/rooms">
              Explore rooms <ArrowUpRight size={16} />
            </Link>
          </header>

          <div className="client-dashboard-stats">
            <article className="client-stat-card">
              <span className="client-stat-icon"><CalendarDays size={19} aria-hidden="true" /></span>
              <span>All stay requests</span>
              <strong>{summary?.counts?.total ?? '—'}</strong>
            </article>
            <article className="client-stat-card">
              <span className="client-stat-icon"><Clock3 size={19} aria-hidden="true" /></span>
              <span>Waiting for confirmation</span>
              <strong>{summary?.counts?.pending ?? '—'}</strong>
            </article>
            <Link className="client-stat-card client-profile-card" to="/profile-settings">
              <span className="client-stat-icon"><UserRound size={19} aria-hidden="true" /></span>
              <span>Keep your details current</span>
              <strong>Edit profile <ArrowUpRight size={16} /></strong>
            </Link>
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}
          {loading && <p className="page-state" role="status">Loading your dashboard…</p>}

          {!loading && !error && (
            <section className="client-dashboard-panel">
              <div className="client-dashboard-panel-heading">
                <div>
                  <p className="eyebrow">YOUR LATEST PLANS</p>
                  <h2>Recent stay requests</h2>
                </div>
                <Link className="text-link" to="/my-bookings">
                  View all stays <ArrowUpRight size={16} />
                </Link>
              </div>

              {latestReservations.length === 0 ? (
                <div className="client-dashboard-empty">
                  <p>You haven’t requested a stay yet.</p>
                  <Link className="text-link" to="/rooms">Browse the rooms</Link>
                </div>
              ) : (
                latestReservations.map((reservation) => {
                  const roomName = reservation.items?.[0]?.room?.type?.name ?? 'Your room';

                  return (
                    <article className="client-reservation-row" key={reservation.id}>
                      <div>
                        <span className="eyebrow">{reservation.reference}</span>
                        <h3>{roomName}</h3>
                        <p>{formatDate(reservation.check_in)} – {formatDate(reservation.check_out)}</p>
                      </div>
                      <span className={`status status-${reservation.status}`}>
                        {reservation.status.replaceAll('_', ' ')}
                      </span>
                    </article>
                  );
                })
              )}
            </section>
          )}
        </div>
      </section>
    </main>
  );
}
