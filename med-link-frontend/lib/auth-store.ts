import { create } from 'zustand';

interface AuthState {
  token: string | null;
  username: string | null;
  role: 'user' | 'pharmacist' | 'admin' | null;
  isLoggedIn: boolean;
  setAuth: (token: string, username: string, role: 'user' | 'pharmacist' | 'admin') => void;
  logout: () => void;
  loadAuth: () => void;
}

export const useAuth = create<AuthState>((set) => ({
  token: null,
  username: null,
  role: null,
  isLoggedIn: false,
  setAuth: (token, username, role) => {
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
    localStorage.setItem('role', role);
    set({ token, username, role, isLoggedIn: true });
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    set({ token: null, username: null, role: null, isLoggedIn: false });
  },
  loadAuth: () => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    const role = localStorage.getItem('role') as 'user' | 'pharmacist' | 'admin' | null;
    if (token && username && role) {
      set({ token, username, role, isLoggedIn: true });
    }
  },
}));
