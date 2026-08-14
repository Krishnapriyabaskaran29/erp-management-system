import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Ensure default state is FALSE so login page displays first
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  const login = () => setIsAdminLoggedIn(true);
  const logout = () => setIsAdminLoggedIn(false);

  return (
    <AuthContext.Provider value={{ isAdminLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}