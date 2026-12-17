import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

function formatDate(value) {
  const [year, month, day] = value.slice(0, 10).split('-').map(Number);

  return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function MyBookings() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    api.get('/my-reservations')
      .then(({ data }) => {
        if (active) setReservations(data.data ?? []);
      })
      .catch(() => {
        if (active) setError('We could not load your stays. Please try again.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="account-page">
      <div className="account-heading">
        <div>
          <p className="eyebrow">YOUR STAYFLOW ACCOUNT</p>
          <h1>Your <em>stays.</em></h1>
        </div>
        <Link className="button button-dark" to="/rooms">
          Find a room <ArrowUpRight size={16} />
        </Link>
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}
      {loading && <p className="page-state" role="status">Loading your stays…</p>}

      {!loading && !error && reservations.length === 0 && (
        <section className="empty-state account-empty">
          <span className="empty-icon"><CalendarDays size={22} /></span>
          <h2>Your next stay is still a blank page.</h2>
          <p>When you make a reservation request, you’ll find it here.</p>
          <Link className="text-link" to="/rooms">Browse available rooms <ArrowUpRight size={16} /></Link>
        </section>
      )}

      <div className="reservation-list">
        {reservations.map((reservation) => {
          const firstRoom = reservation.items?.[0]?.room;
          const roomName = firstRoom?.type?.name ?? 'Your room';

          return (
            <article className="reservation-card" key={reservation.id}>
              <div className="reservation-main">
                <span className="eyebrow">{reservation.reference}</span>
                <h2>{roomName}</h2>
                <p>
                  {formatDate(reservation.check_in)} – {formatDate(reservation.check_out)}
                  <span className="reservation-dot">·</span>
                  {reservation.guests} {reservation.guests === 1 ? 'guest' : 'guests'}
                </p>
              </div>
              <div className="reservation-summary">
                <span className={`status status-${reservation.status}`}>
                  {reservation.status.replaceAll('_', ' ')}
                </span>
                <strong>{Number(reservation.total_amount).toLocaleString()} MAD</strong>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
