import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for mock active user session
    const storedUser = localStorage.getItem('urbangroom_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error(e);
      }
    } else {
      // Create a default mock user for demonstration
      const defaultUser = {
        id: 1,
        name: 'Grooming Explorer',
        email: 'user@urbangroom.com',
        skinProfile: null
      };
      setUser(defaultUser);
      localStorage.setItem('urbangroom_user', JSON.stringify(defaultUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const mockUser = {
      id: 1,
      name: 'Grooming Explorer',
      email: email,
      skinProfile: user?.skinProfile || null
    };
    setUser(mockUser);
    localStorage.setItem('urbangroom_user', JSON.stringify(mockUser));
    return true;
  };

  const register = (name, email, password) => {
    const mockUser = {
      id: Date.now(),
      name: name,
      email: email,
      skinProfile: null
    };
    setUser(mockUser);
    localStorage.setItem('urbangroom_user', JSON.stringify(mockUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('urbangroom_user');
  };

  const updateSkinProfile = (profile) => {
    const updatedUser = { ...user, skinProfile: profile };
    setUser(updatedUser);
    localStorage.setItem('urbangroom_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateSkinProfile, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
