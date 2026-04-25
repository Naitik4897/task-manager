/*
  FILE PURPOSE:
  A custom hook that works like useState but also saves the value
  to localStorage so it survives page refresh.

  WHAT THIS FILE DOES:
  - Reads from localStorage on first render (so data persists on refresh)
  - Updates both React state AND localStorage when value changes
  - Used in AuthContext to persist the auth token

  WHEN INTERVIEWER ASKS:
  - "This is a custom hook — it starts with 'use' and uses other hooks inside"
  - "localStorage stores data as strings so we use JSON.parse and JSON.stringify"
  - "try/catch handles cases where localStorage is blocked (private mode)"

  HOW TO CHANGE FOR INTERVIEW:
  - You can use this for any persistent data: theme, language, cart items
  - Example: const [theme, setTheme] = useLocalStorage("theme", "light")
  - Example: const [cart, setCart] = useLocalStorage("cart", [])
  - No changes needed inside this file — just pass different key and value
*/

import { useState } from "react";

const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // on first render — check if value already exists in localStorage
      // CHANGE: this runs for any key you pass in
      const item = localStorage.getItem(key);
      // if found — parse from string back to JS value
      // if not found — use the initialValue you passed in
      return item ? JSON.parse(item) : initialValue;
    } catch {
      // if localStorage is unavailable — just use initialValue
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      setStoredValue(value);
      // save to localStorage as a string every time value changes
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("localStorage error:", error);
    }
  };

  // returns exactly like useState: [value, setter]
  return [storedValue, setValue];
};

export default useLocalStorage;