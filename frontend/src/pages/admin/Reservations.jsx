import { useEffect, useState } from 'react';
import api from '../../api';
import getApiErrorMessage from '../../utils/getApiErrorMessage';
import AdminHeading from './AdminHeading';

const reservationStatuses = ['pending', 'confirmed', 'checked_in', 'checked_out', 'cancelled'];

export default function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadReservations() {
    setError('');

    try {
      const { data } = await api.get('/admin/reservations');
      setReservations(data.data ?? []);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Reservation requests could not be loaded.'));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    api.get('/admin/reservations')
      .then(({ data }) => {
        if (active) setReservations(data.data ?? []);
      })
      .catch((requestError) => {
        if (active) {
          setError(getApiErrorMessage(requestError, 'Reservation requests could not be loaded.'));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function updateStatus(id, status) {
    setError('');

    try {
      await api.patch(`/admin/reservations/${id}/status`, { status });
      await loadReservations();
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'The reservation status could not be changed.'));
    }
  }

  return (
    <>
      <AdminHeading eyebrow="GUEST PLANS" title={<>Reservation requests<em>.</em></>} />
      {error && <p className="form-error" role="alert">{error}</p>}
      {loading && <p className="page-state" role="status">Loading reservation requests…</p>}
      {!loading && (
        <section className="admin-panel">
          {reservations.length === 0 ? (
            <p className="empty-inline">There are no reservation requests yet.</p>
          ) : (
            reservations.map((reservation) => (
              <div className="admin-row" key={reservation.id}>
                <div>
                  <strong>{reservation.user?.name ?? 'Guest'} · {reservation.reference}</strong>
                  <small>{reservation.check_in} – {reservation.check_out}</small>
                </div>
                <select
                  aria-label={`Status for ${reservation.reference}`}
                  value={reservation.status}
                  onChange={(event) => updateStatus(reservation.id, event.target.value)}
                >
                  {reservationStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status.replaceAll('_', ' ')}
                    </option>
                  ))}
                </select>
                <b>{Number(reservation.total_amount).toLocaleString()} MAD</b>
              </div>
            ))
          )}
        </section>
      )}
    </>
  );
}
