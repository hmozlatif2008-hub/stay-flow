import { ArrowUpRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const fallbackImage = 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85';

export default function RoomCard({ room }) {
  const type = room.type ?? {};
  const price = Number(room.price_override ?? type.base_price ?? 0);

  return (
    <article className="stay-card">
      <Link className="stay-image" to={`/book/${room.id}`} aria-label={`View ${type.name ?? 'room'}`}>
        <img
          src={type.image_url || fallbackImage}
          alt={type.name ? `${type.name} at STAYFLOW` : 'A quiet, comfortable hotel room'}
          loading="lazy"
        />
      </Link>

      <div className="stay-card-body">
        <div className="stay-card-heading">
          <div>
            <p className="room-number">Room {room.number}</p>
            <h3>{type.name ?? 'Hotel room'}</h3>
          </div>
          <p className="stay-price">
            {price.toLocaleString()}
            <span>MAD <small>per night</small></span>
          </p>
        </div>

        <p className="stay-description">{type.description}</p>

        <div className="stay-card-bottom">
          <div className="stay-facts">
            <span><Users size={16} /> Up to {type.capacity ?? 2} guests</span>
          </div>
          <Link className="text-link" to={`/book/${room.id}`}>
            Book this room <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
