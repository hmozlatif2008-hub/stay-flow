import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import RoomCard from '../components/RoomCard';

const heroImage = 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2200&q=90';
const aboutImage = 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85';

function getFeaturedRooms(rooms) {
  const featuredRooms = [];

  for (const room of rooms) {
    const typeAlreadyShown = featuredRooms.some(
      (featuredRoom) => featuredRoom.room_type_id === room.room_type_id,
    );

    if (!typeAlreadyShown) {
      featuredRooms.push(room);
    }

    if (featuredRooms.length === 3) {
      break;
    }
  }

  return featuredRooms;
}

export default function Home() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    api.get('/rooms')
      .then(({ data }) => {
        if (active) setRooms(data.data ?? []);
      })
      .catch(() => {
        if (active) setError('Rooms could not be loaded. Please try again later.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const featuredRooms = getFeaturedRooms(rooms);

  return (
    <main>
      <section className="home-hero" aria-labelledby="home-heading">
        <img
          className="home-hero-image"
          src={heroImage}
          alt="Hotel courtyard in Agadir"
          fetchPriority="high"
        />
        <div className="home-hero-shade" />

        <div className="home-hero-content">
          <p className="eyebrow hero-eyebrow"><span /> STAYFLOW · AGADIR</p>
          <h1 id="home-heading">Find a room<br /><em>for your stay.</em></h1>
          <p className="hero-intro">
            Choose a room, select your dates and send us a booking request.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#stays">
              Browse rooms <ArrowRight size={17} />
            </a>
            <Link className="button button-outline" to="/contact">Contact us</Link>
          </div>
        </div>

        <div className="hero-location"><MapPin size={16} /> Agadir, Morocco</div>
      </section>

      <section className="stays-section" id="stays">
        <div className="section-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ROOMS AND PRICES</p>
              <h2>Choose your <em>room.</em></h2>
            </div>
            <div className="home-room-actions">
              <p className="section-heading-note">
                Check the price and room details, then send a request.
              </p>
              <Link className="text-link" to="/rooms">
                See all rooms <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {error && <p className="notice" role="alert">{error}</p>}
          {loading && <p className="page-state" role="status">Loading rooms…</p>}
          {!loading && !error && featuredRooms.length === 0 && (
            <div className="empty-state">
              <h3>No rooms are available right now.</h3>
              <p>Contact us and we’ll help you plan your stay.</p>
              <Link className="text-link" to="/contact">
                Contact us <ArrowUpRight size={16} />
              </Link>
            </div>
          )}

          <div className="stays-grid">
            {featuredRooms.map((room) => (
              <RoomCard key={room.room_type_id ?? room.id} room={room} />
            ))}
          </div>
        </div>
      </section>

      <section className="story-section" id="about">
        <div className="story-photo">
          <img
            src={aboutImage}
            alt="A bright and comfortable hotel room"
            loading="lazy"
          />
        </div>
        <div className="story-copy">
          <p className="eyebrow">ABOUT STAYFLOW</p>
          <h2>A comfortable stay<br />in <em>Agadir.</em></h2>
          <p className="body-copy">
            Find a room that suits your trip. Our team reviews your request
            and confirms your dates with you.
          </p>
          <Link className="button button-dark" to="/contact">
            Ask a question <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
