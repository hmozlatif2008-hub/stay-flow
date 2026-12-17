import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import RoomCard from '../components/RoomCard';
import getApiErrorMessage from '../utils/getApiErrorMessage';

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [totalRooms, setTotalRooms] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    api.get('/rooms', { params: { page } })
      .then(({ data }) => {
        if (!active) return;

        setRooms(data.data ?? []);
        setLastPage(data.last_page ?? 1);
        setTotalRooms(data.total ?? 0);
      })
      .catch((requestError) => {
        if (active) {
          setError(getApiErrorMessage(requestError, 'Rooms could not be loaded.'));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page]);

  function changePage(nextPage) {
    setLoading(true);
    setError('');
    setPage(nextPage);
  }

  return (
    <main className="rooms-page">
      <Link className="back-link" to="/">
        <ArrowLeft size={16} aria-hidden="true" /> Home
      </Link>

      <header className="rooms-page-heading">
        <div>
          <p className="eyebrow">ROOMS AND PRICES</p>
          <h1>All available <em>rooms.</em></h1>
          <p>
            {loading
              ? 'Browse available rooms and prices.'
              : `${totalRooms} rooms available. Choose a room number to send a request.`}
          </p>
        </div>
      </header>

      {error && <p className="form-error" role="alert">{error}</p>}
      {loading && <p className="page-state" role="status">Loading rooms…</p>}

      {!loading && !error && rooms.length === 0 && (
        <div className="empty-state">
          <h2>No rooms are available right now.</h2>
          <p>Please check again later or contact our team.</p>
          <Link className="text-link" to="/contact">Contact us <ArrowRight size={16} /></Link>
        </div>
      )}

      {!loading && !error && rooms.length > 0 && (
        <>
          <div className="stays-grid">
            {rooms.map((room) => <RoomCard key={room.id} room={room} />)}
          </div>

          {lastPage > 1 && (
            <nav className="rooms-pagination" aria-label="Room pages">
              <button
                className="rooms-page-button"
                type="button"
                onClick={() => changePage(page - 1)}
                disabled={page === 1 || loading}
              >
                <ArrowLeft size={16} aria-hidden="true" /> Previous
              </button>
              <span>Page {page} of {lastPage}</span>
              <button
                className="rooms-page-button"
                type="button"
                onClick={() => changePage(page + 1)}
                disabled={page === lastPage || loading}
              >
                Next <ArrowRight size={16} aria-hidden="true" />
              </button>
            </nav>
          )}
        </>
      )}
    </main>
  );
}
