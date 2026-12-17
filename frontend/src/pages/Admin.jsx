import { BedDouble, CalendarCheck, LayoutDashboard, Mail, Settings } from 'lucide-react';
import { NavLink, Route, Routes } from 'react-router-dom';
import RoomsPage from './admin/Rooms';
import ContactMessages from './admin/ContactMessages';
import Overview from './admin/Overview';
import Reservations from './admin/Reservations';
import SettingsPage from './admin/Settings';

export default function Admin() {
  return (
    <main className="admin-layout">
      <aside className="admin-sidebar">
        <p className="eyebrow">STAYFLOW / YOUR DESK</p>
        <nav aria-label="Management navigation">
          <NavLink end to="/admin"><LayoutDashboard size={17} /> Overview</NavLink>
          <NavLink to="/admin/rooms"><BedDouble size={17} /> Rooms</NavLink>
          <NavLink to="/admin/reservations"><CalendarCheck size={17} /> Reservations</NavLink>
          <NavLink to="/admin/messages"><Mail size={17} /> Guest messages</NavLink>
          <NavLink to="/admin/settings"><Settings size={17} /> Settings</NavLink>
        </nav>
        <p className="sidebar-note">A thoughtful stay begins with thoughtful details.</p>
      </aside>

      <section className="admin-main">
        <Routes>
          <Route index element={<Overview />} />
          <Route path="rooms" element={<RoomsPage />} />
          <Route path="reservations" element={<Reservations />} />
          <Route path="messages" element={<ContactMessages />} />
          <Route path="settings" element={<SettingsPage />} />
        </Routes>
      </section>
    </main>
  );
}
