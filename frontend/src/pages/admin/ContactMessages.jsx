import { Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '../../api';
import getApiErrorMessage from '../../utils/getApiErrorMessage';
import AdminHeading from './AdminHeading';

export default function ContactMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    api.get('/admin/contact-messages')
      .then(({ data }) => {
        if (active) setMessages(data.data ?? []);
      })
      .catch((requestError) => {
        if (active) {
          setError(getApiErrorMessage(requestError, 'Messages could not be loaded.'));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function markAsRead(id) {
    setError('');

    try {
      const { data } = await api.patch(`/admin/contact-messages/${id}/read`);
      setMessages((current) => current.map((message) => (message.id === id ? data : message)));
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'This message could not be updated.'));
    }
  }

  return (
    <>
      <AdminHeading eyebrow="GUEST NOTES" title={<>Messages<em>.</em></>} />
      {error && <p className="form-error" role="alert">{error}</p>}
      {loading && <p className="page-state" role="status">Loading messages…</p>}
      {!loading && messages.length === 0 && (
        <section className="admin-panel empty-inbox">
          <span className="empty-icon"><Mail size={20} /></span>
          <h2>No notes just yet.</h2>
          <p>Messages sent through the contact form will appear here.</p>
        </section>
      )}
      {!loading && messages.length > 0 && (
        <div className="message-list">
          {messages.map((message) => (
            <article className={`message-card${message.read_at ? ' is-read' : ''}`} key={message.id}>
              <div className="message-heading">
                <div>
                  <p className="eyebrow">
                    {new Date(message.created_at).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                  <h2>{message.name}</h2>
                  <a href={`mailto:${message.email}`}>{message.email}</a>
                </div>
                <span className={`status ${message.read_at ? 'status-read' : 'status-new'}`}>
                  {message.read_at ? 'Read' : 'New'}
                </span>
              </div>
              <p className="message-body">{message.message}</p>
              {!message.read_at && (
                <button className="text-link text-button" type="button" onClick={() => markAsRead(message.id)}>
                  Mark as read <span aria-hidden="true">→</span>
                </button>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  );
}
