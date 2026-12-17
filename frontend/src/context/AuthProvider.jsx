import { useEffect, useState } from 'react';
import api from '../api';
import AuthContext from './AuthContext';

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('stayflow_token')));

  useEffect(() => {
    if (!localStorage.getItem('stayflow_token')) return undefined;

    let active = true;

    api.get('/me')
      .then(({ data }) => {
        if (active) setUser(data);
      })
      .catch(() => {
        if (active) localStorage.removeItem('stayflow_token');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function login(credentials) {
    const { data } = await api.post('/login', credentials);
    localStorage.setItem('stayflow_token', data.token);
    setUser(data.user);
    return data.user;
  }

  async function register(details) {
    const { data } = await api.post('/register', details);
    localStorage.setItem('stayflow_token', data.token);
    setUser(data.user);
    return data.user;
  }

  async function updateProfile(details) {
    const { data } = await api.patch('/me', details);
    setUser(data);
    return data;
  }

  async function logout() {
    try {
      await api.post('/logout');
    } finally {
      localStorage.removeItem('stayflow_token');
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
