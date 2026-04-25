/*
  FILE PURPOSE:
  A custom hook that delays updating a value until the user
  stops changing it for a set amount of time (default 500ms).

  WHAT THIS FILE DOES:
  - Takes a value (usually search input) and a delay (milliseconds)
  - Waits until user stops typing before returning the updated value
  - Prevents sending an API call / filtering on every single keystroke

  WHEN INTERVIEWER ASKS:
  - "Without debounce, if user types 'hello' — filter runs 5 times"
  - "With debounce — filter runs only once after user stops typing"
  - "setTimeout creates the delay, clearTimeout cancels it if value changes again"
  - "The cleanup function (return) runs before every re-render"

  HOW TO CHANGE FOR INTERVIEW:
  - Change delay from 500 to 300 for faster response
  - Change delay to 1000 if the operation is expensive (API call)
  - You can use this for any input — search, filters, form fields
  - No changes needed inside — just pass your value and optional delay
*/

import { useState, useEffect } from "react";

const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // start a timer — will update debouncedValue after delay ms
    // CHANGE: increase delay if your operation is expensive
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // cleanup: if value changes before delay ends — cancel the old timer
    // this is why it only fires ONCE when user stops typing
    return () => clearTimeout(timer);

  }, [value, delay]); // re-run every time value or delay changes

  return debouncedValue; // this only updates after user stops typing
};

export default useDebounce;