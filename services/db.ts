
import { User } from '../types';

// This service acts as a Local Database API.
// It persists data to localStorage so it survives page reloads.

const USERS_KEY = 'scheme_finder_users';
const DATA_PREFIX = 'scheme_finder_data_';

export const db = {
  auth: {
    signup: (email: string, password: string): User => {
      const usersRaw = localStorage.getItem(USERS_KEY);
      const users = usersRaw ? JSON.parse(usersRaw) : [];
      
      const existing = users.find((u: any) => u.email === email);
      if (existing) {
        existing.password = password;
      } else {
        users.push({ email, password });
      }
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      
      return { email };
    },

    login: (email: string, password: string): User => {
      const usersRaw = localStorage.getItem(USERS_KEY);
      const users = usersRaw ? JSON.parse(usersRaw) : [];
      
      const user = users.find((u: any) => u.email === email && u.password === password);
      
      if (!user) {
        throw new Error('Invalid email or password.');
      }
      
      return { email: user.email };
    }
  },

  data: {
    getSavedSchemes: (email: string): string[] => {
      const key = `${DATA_PREFIX}${email}`;
      const dataRaw = localStorage.getItem(key);
      const data = dataRaw ? JSON.parse(dataRaw) : {};
      return data.savedSchemes || [];
    },

    toggleSaveScheme: (email: string, schemeName: string): string[] => {
      const key = `${DATA_PREFIX}${email}`;
      const dataRaw = localStorage.getItem(key);
      const data = dataRaw ? JSON.parse(dataRaw) : {};
      
      let saved = data.savedSchemes || [];
      
      if (saved.includes(schemeName)) {
        saved = saved.filter((s: string) => s !== schemeName);
      } else {
        saved.push(schemeName);
      }
      
      localStorage.setItem(key, JSON.stringify({ ...data, savedSchemes: saved }));
      return saved;
    }
  }
};
