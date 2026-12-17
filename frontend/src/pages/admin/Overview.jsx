import {
  BedDouble,
  CalendarCheck,
  Clock3,
  DollarSign,
  RefreshCw,
  UsersRound,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import api from '../../api';
import getApiErrorMessage from '../../utils/getApiErrorMessage';
import { readDashboardSettings } from '../../utils/dashboardSettings';

export default function Overview() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [displaySettings] = useState(readDashboardSettings);

  useEffect(() => {
    let active = true;

    api.get('/admin/dashboard')
      .then(({ data }) => {
        if (active) setStats(data);
      })
      .catch((requestError) => {
        if (active) {
          setError(getApiErrorMessage(requestError, 'The dashboard could not be loaded.'));
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
          setRefreshing(false);
        }
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  function refreshDashboard() {
    setError('');
    setRefreshing(true);
    setReloadKey((currentKey) => currentKey + 1);
  }

  const latestReservations = stats?.latest ?? [];
  const visibleReservations = displaySettings.prioritizePendingReservations
    ? [...latestReservations].sort((first, second) => (
      Number(second.status === 'pending') - Number(first.status === 'pending')
    ))
    : latestReservations;

  const statistics = stats ? [
    {
      label: 'Rooms in the collection',
      value: stats.rooms,
      hint: 'Across all room types',
      Icon: BedDouble,
    },
    {
      label: 'Rooms available',
      value: stats.available_rooms,
      hint: 'Ready for incoming guests',
      Icon: BedDouble,
    },
    {
      label: 'Reservation requests',
      value: stats.reservations,
      hint: 'All guest stays',
      Icon: CalendarCheck,
    },
    {
      label: 'Waiting for a reply',
      value: stats.pending,
      hint: 'Needs a team review',
      Icon: Clock3,
    },
    {
      label: 'Guest accounts',
      value: stats.clients,
      hint: 'Registered clients',
      Icon: UsersRound,
    },
    {
      label: 'Recorded revenue',
      value: `${Number(stats.revenue ?? 0).toLocaleString()} MAD`,
      hint: 'Confirmed and completed stays',
      Icon: DollarSign,
      highlight: true,
    },
  ] : [];

  return (
    <>
      <header className="dashboard-heading">
        <div>
          <p className="eyebrow">YOUR HOTEL, AT A GLANCE</p>
          <h1>Good to see you<em>.</em></h1>
          <p className="dashboard-intro">
            A clear view of your rooms, reservations and guests.
          </p>
        </div>
        <button
          className="dashboard-refresh"
          type="button"
          onClick={refreshDashboard}
          disabled={refreshing}
        >
          <RefreshCw
            className={refreshing ? 'is-spinning' : ''}
            size={17}
            aria-hidden="true"
          />
          {refreshing ? 'Refreshing…' : 'Refresh data'}
        </button>
      </header>

      {error && <p className="form-error" role="alert">{error}</p>}
      {loading && <p className="page-state" role="status">Gathering the latest details…</p>}

      {!loading && stats && (
        <>
          <div className={`stats-grid${displaySettings.compactStats ? ' stats-grid-compact' : ''}`}>
            {statistics.map(({ label, value, hint, Icon, highlight }) => (
              <article
                className={`stat-card${highlight ? ' stat-card-highlight' : ''}`}
                key={label}
              >
                <div className="stat-card-top">
                  <span className="stat-icon">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                </div>
                <span className="stat-label">{label}</span>
                <strong className="stat-value">{value}</strong>
                <span className="stat-hint">{hint}</span>
              </article>
            ))}
          </div>

          {displaySettings.showRecentReservations && (
            <section className="admin-panel dashboard-recent">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">RECENT ACTIVITY</p>
                  <h2>Latest reservations</h2>
                  <p className="panel-subtitle">The most recent guest requests.</p>
                </div>
                <NavLink className="dashboard-link" to="/admin/reservations">
                  View all <span aria-hidden="true">→</span>
                </NavLink>
              </div>
              {visibleReservations.length === 0 ? (
                <p className="empty-inline">There are no reservation requests yet.</p>
              ) : (
                visibleReservations.map((reservation) => (
                  <div className="admin-row dashboard-reservation" key={reservation.id}>
                    <div>
                      <strong>{reservation.user?.name ?? 'Guest'}</strong>
                      <small>
                        {reservation.reference} · {reservation.check_in} – {reservation.check_out}
                      </small>
                    </div>
                    <span className={`status status-${reservation.status}`}>
                      {reservation.status.replaceAll('_', ' ')}
                    </span>
                    <b>{Number(reservation.total_amount).toLocaleString()} MAD</b>
                  </div>
                ))
              )}
            </section>
          )}
        </>
      )}
    </>
  );
}
