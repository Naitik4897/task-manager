/*
  FILE PURPOSE:
  Manages authentication state for the entire app using Context API.
  Any component anywhere in the app can access user info and login/logout.

  WHAT THIS FILE DOES:
  - Creates AuthContext (the container for auth data)
  - AuthProvider wraps the whole app and provides auth to all children
  - Stores token in localStorage using useLocalStorage hook (survives refresh)
  - Exposes: user object, token string, login function, logout function
  - useAuth() is a custom hook — shortcut to use this context anywhere

  WHEN INTERVIEWER ASKS ABOUT CONTEXT API:
  - "Context avoids prop drilling — passing props through many levels"
  - "createContext() creates the context object"
  - "Provider wraps children and gives them access to value"
  - "useContext() reads the value from the nearest Provider above"
  - "Any component that calls useAuth() gets user, token, login, logout"

  HOW TO CHANGE FOR INTERVIEW:
  - Add more fields to user object: role, avatar, permissions
  - Replace fake login with real API call using fetch or axios
  - Add a "register" function alongside login
  - Add role-based access: if user.role !== "admin" → redirect
*/

import { createContext, useContext, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

// Step 1: create the context object
// CHANGE: rename AuthContext if your domain needs it
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // token stored in localStorage — survives page refresh
  const [token, setToken] = useLocalStorage("token", null);

  // user stored in useState — lost on refresh BUT restored from token check
  // CHANGE: replace with real user object from API
  const [user, setUser] = useState(
    token ? { name: "Naitik", email: "naitik@gmail.com" } : null
  );

  const login = (email, password) => {
    /*
      CHANGE: replace this block with a real API call
      Example with fetch:
        const res = await fetch("/api/login", {
          method: "POST",
          body: JSON.stringify({ email, password }),
          headers: { "Content-Type": "application/json" }
        })
        const data = await res.json()
        setToken(data.token)
        setUser(data.user)
    */
    const fakeToken = "fake-jwt-token-12345"; // CHANGE: remove this line with real API
    setToken(fakeToken);
    setUser({ name: "Naitik", email }); // CHANGE: use real user from API response
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    // CHANGE: add API logout call here if needed
  };

  // everything in value is accessible by any component using useAuth()
  // CHANGE: add more values here if needed — like "role", "permissions"
  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// useAuth is a custom hook — shortcut so you don't write useContext(AuthContext) every time
// USAGE in any component: const { user, login, logout } = useAuth()
export const useAuth = () => useContext(AuthContext);