import { ArrowLeft, CalendarDays, Check, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import getApiErrorMessage from '../utils/getApiErrorMessage';

const fallbackRoomImage =
  'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85';

function localDateString(date = new Date()) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
}

function followingDateString(value) {
  const date = value ? new Date(`${value}T12:00:00`) : new Date();
  date.setDate(date.getDate() + 1);
  return localDateString(date);
}

export default function Booking() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    check_in: '',
    check_out: '',
    guests: '1',
    special_requests: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    let active = true;

    api.get(`/rooms/${roomId}`)
      .then(({ data }) => {
        if (active) setRoom(data);
      })
      .catch(() => {
        if (active) setError('This room could not be found. It may no longer be available.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [roomId]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => {
      const updated = { ...current, [name]: value };

      if (name === 'check_in' && updated.check_out && updated.check_out <= value) {
        updated.check_out = '';
      }

      return updated;
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await api.post('/reservations', {
        ...form,
        room_id: Number(roomId),
        guests: Number(form.guests),
      });
      setConfirmed(true);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Your reservation could not be made. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <main className="page-state" role="status">Loading room details…</main>;
  }

  if (!room) {
    return (
      <main className="booking-page">
        <p className="form-error" role="alert">{error || 'This room is no longer available.'}</p>
            <Link className="text-link" to="/rooms"><ArrowLeft size={16} /> Back to all rooms</Link>
      </main>
    );
  }

  const roomType = room.type ?? {};
  const price = Number(room.price_override ?? roomType.base_price ?? 0);

  if (confirmed) {
    return (
      <main className="booking-success">
        <span className="success-icon"><Check size={22} /></span>
        <p className="eyebrow">YOUR REQUEST IS WITH US</p>
        <h1>Thank you.<br /><em>We’ll take it from here.</em></h1>
        <p className="body-copy">
          Your request for {roomType.name ?? 'this room'} has been received.
          You can follow its status from your account.
        </p>
        <button className="button button-dark" type="button" onClick={() => navigate('/my-bookings')}>
          View my stays <ArrowLeft size={16} />
        </button>
      </main>
    );
  }

  return (
    <main className="booking-page">
        <Link className="back-link" to="/rooms"><ArrowLeft size={16} /> Back to all rooms</Link>
      <div className="booking-heading">
        <p className="eyebrow">MAKE YOURSELF AT HOME</p>
        <h1>Plan your <em>stay.</em></h1>
      </div>

      <div className="booking-layout">
        <article className="booking-room-card">
          <img
            src={roomType.image_url || fallbackRoomImage}
            alt={roomType.name ? `${roomType.name} at STAYFLOW` : 'Your selected room'}
          />
          <div className="booking-room-info">
            <p className="eyebrow">THE STAYFLOW COLLECTION</p>
            <h2>{roomType.name ?? 'Your selected room'}</h2>
            <p>{roomType.description}</p>
            <div className="booking-price">
              {price.toLocaleString()} MAD <span>per night</span>
            </div>
          </div>
        </article>

        <form className="booking-form" onSubmit={handleSubmit}>
          <p className="eyebrow">A FEW DETAILS</p>
          <h2>When would you like to stay?</h2>
          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="form-two-column">
            <label className="field">
              <span><CalendarDays size={15} /> Check in</span>
              <input
                type="date"
                name="check_in"
                value={form.check_in}
                onChange={updateField}
                min={localDateString()}
                required
              />
            </label>
            <label className="field">
              <span><CalendarDays size={15} /> Check out</span>
              <input
                type="date"
                name="check_out"
                value={form.check_out}
                onChange={updateField}
                min={followingDateString(form.check_in)}
                required
              />
            </label>
          </div>

          <label className="field">
            <span><Users size={15} /> Guests</span>
            <select name="guests" value={form.guests} onChange={updateField}>
              {Array.from({ length: roomType.capacity ?? 2 }, (_, index) => (
                <option key={index + 1} value={index + 1}>{index + 1} {index === 0 ? 'guest' : 'guests'}</option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Anything we should know? <small>Optional</small></span>
            <textarea
              name="special_requests"
              rows={4}
              maxLength={1000}
              value={form.special_requests}
              onChange={updateField}
              placeholder="A small detail can make a big difference."
            />
          </label>

          <button className="button button-dark submit-button" type="submit" disabled={submitting}>
            {submitting ? 'Sending your request…' : 'Request this stay'}
            <ArrowLeft className="button-arrow" size={16} />
          </button>
          <p className="form-footnote">No payment is taken online for this reservation request.</p>
        </form>
      </div>
    </main>
  );
}
