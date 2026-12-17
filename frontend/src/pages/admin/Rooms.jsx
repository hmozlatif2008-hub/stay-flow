import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '../../api';
import getApiErrorMessage from '../../utils/getApiErrorMessage';

const emptyRoomForm = {
  room_type_id: '',
  number: '',
  floor: '',
  status: 'available',
  price_override: '',
  description: '',
};

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [form, setForm] = useState(emptyRoomForm);
  const [editingRoom, setEditingRoom] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    api.get('/admin/rooms')
      .then(({ data }) => {
        if (!active) return;

        const loadedRooms = data.data ?? [];
        const availableTypes = new Map();

        loadedRooms.forEach((room) => {
          if (room.type) availableTypes.set(room.type.id, room.type);
        });

        setRooms(loadedRooms);
        setRoomTypes([...availableTypes.values()]);
      })
      .catch((requestError) => {
        if (active) {
          setError(getApiErrorMessage(requestError, 'Room information could not be loaded.'));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  function openNewRoomForm() {
    setEditingRoom(null);
    setForm({
      ...emptyRoomForm,
      room_type_id: roomTypes[0] ? String(roomTypes[0].id) : '',
    });
    setError('');
    setFormOpen(true);
  }

  function openEditRoomForm(room) {
    setEditingRoom(room);
    setForm({
      room_type_id: String(room.room_type_id),
      number: room.number,
      floor: room.floor ?? '',
      status: room.status,
      price_override: room.price_override ?? '',
      description: room.description ?? '',
    });
    setError('');
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingRoom(null);
    setForm(emptyRoomForm);
  }

  function updateField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  async function saveRoom(event) {
    event.preventDefault();
    setError('');
    setSaving(true);

    const roomData = {
      ...form,
      room_type_id: Number(form.room_type_id),
      floor: form.floor === '' ? null : Number(form.floor),
      price_override: form.price_override === '' ? null : Number(form.price_override),
      description: form.description.trim() || null,
    };

    try {
      const response = editingRoom
        ? await api.put(`/admin/rooms/${editingRoom.id}`, roomData)
        : await api.post('/admin/rooms', roomData);
      const savedRoom = response.data;

      setRooms((currentRooms) => {
        const updatedRooms = editingRoom
          ? currentRooms.map((room) => (room.id === savedRoom.id ? savedRoom : room))
          : [...currentRooms, savedRoom];

        return updatedRooms.sort((firstRoom, secondRoom) => (
          firstRoom.number.localeCompare(secondRoom.number, undefined, { numeric: true })
        ));
      });
      closeForm();
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'The room could not be saved.'));
    } finally {
      setSaving(false);
    }
  }

  async function deleteRoom(room) {
    const confirmed = window.confirm(`Delete room ${room.number}?`);
    if (!confirmed) return;

    setError('');
    setDeletingId(room.id);

    try {
      await api.delete(`/admin/rooms/${room.id}`);
      setRooms((currentRooms) => currentRooms.filter((currentRoom) => currentRoom.id !== room.id));
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'The room could not be deleted.'));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <>
      <header className="admin-heading">
        <div>
          <p className="eyebrow">THE COLLECTION</p>
          <h1>Rooms<em>.</em></h1>
        </div>
        {!formOpen && (
          <button
            className="button button-dark room-add-button"
            type="button"
            onClick={openNewRoomForm}
            disabled={loading || roomTypes.length === 0}
          >
            <Plus size={17} aria-hidden="true" /> Add room
          </button>
        )}
      </header>

      {error && <p className="form-error" role="alert">{error}</p>}

      {formOpen && (
        <section className="admin-panel room-form-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">ROOM DETAILS</p>
              <h2>{editingRoom ? 'Edit room' : 'Add a room'}</h2>
            </div>
            <button
              className="icon-button"
              type="button"
              onClick={closeForm}
              aria-label="Close room form"
              disabled={saving}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <form className="room-form" onSubmit={saveRoom}>
            <div className="room-form-grid">
              <label className="field">
                <span>Room number</span>
                <input
                  name="number"
                  value={form.number}
                  onChange={updateField}
                  maxLength={20}
                  required
                />
              </label>

              <label className="field">
                <span>Room type</span>
                <select
                  name="room_type_id"
                  value={form.room_type_id}
                  onChange={updateField}
                  required
                  disabled={roomTypes.length === 0}
                >
                  {roomTypes.map((type) => (
                    <option key={type.id} value={type.id}>{type.name}</option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Floor</span>
                <input
                  type="number"
                  name="floor"
                  value={form.floor}
                  onChange={updateField}
                  min="0"
                  max="255"
                />
              </label>

              <label className="field">
                <span>Custom price per night (MAD)</span>
                <input
                  type="number"
                  name="price_override"
                  value={form.price_override}
                  onChange={updateField}
                  min="0"
                  step="0.01"
                />
                <small>Leave empty to use the room type price.</small>
              </label>

              <label className="field room-description-field">
                <span>Description</span>
                <textarea
                  name="description"
                  rows={3}
                  value={form.description}
                  onChange={updateField}
                  maxLength={2000}
                />
              </label>
            </div>

            <div className="room-form-actions">
              <button
                className="text-link text-button"
                type="button"
                onClick={closeForm}
                disabled={saving}
              >
                Cancel
              </button>
              <button
                className="button button-dark"
                type="submit"
                disabled={saving || roomTypes.length === 0}
              >
                {saving ? 'Saving…' : editingRoom ? 'Save changes' : 'Create room'}
              </button>
            </div>
          </form>
        </section>
      )}

      {loading && <p className="page-state" role="status">Loading rooms…</p>}

      {!loading && (
        <section className="admin-panel room-list-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">ROOM MANAGEMENT</p>
              <h2>Available rooms <span className="room-count">{rooms.length}</span></h2>
              <p className="panel-subtitle">Rooms currently open for booking.</p>
            </div>
          </div>

          {rooms.length === 0 ? (
            <p className="empty-inline">No available rooms to show.</p>
          ) : (
            rooms.map((room) => (
              <article className="admin-row room-admin-row" key={room.id}>
                <div>
                  <strong>Room {room.number}</strong>
                  <small>
                    {room.type?.name ?? 'Uncategorised room'}
                    {room.floor ? ` · Floor ${room.floor}` : ''}
                  </small>
                </div>
                <span className={`status status-${room.status}`}>
                  {room.status.replaceAll('_', ' ')}
                </span>
                <b>
                  {Number(room.price_override ?? room.type?.base_price ?? 0).toLocaleString()} MAD
                </b>
                <div className="room-actions">
                  <button
                    className="room-action-button"
                    type="button"
                    onClick={() => openEditRoomForm(room)}
                    aria-label={`Edit room ${room.number}`}
                  >
                    <Pencil size={15} aria-hidden="true" /> Edit
                  </button>
                  <button
                    className="room-action-button room-delete-button"
                    type="button"
                    onClick={() => deleteRoom(room)}
                    disabled={deletingId === room.id}
                    aria-label={`Delete room ${room.number}`}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                    {deletingId === room.id ? 'Deleting…' : 'Delete'}
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      )}
    </>
  );
}
