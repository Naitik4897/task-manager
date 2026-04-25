/*
  FILE PURPOSE:
  A custom hook for fetching data from any URL.
  Handles loading state, error state, and data automatically.

  WHAT THIS FILE DOES:
  - Takes a URL string
  - Returns { data, loading, error } — all three states covered
  - Automatically fetches when URL changes
  - Sets loading=true while fetching, loading=false when done

  WHEN INTERVIEWER ASKS:
  - "This replaces writing the same fetch + try/catch in every component"
  - "loading state shows a spinner, error state shows an error message"
  - "The useEffect dependency [url] means it re-fetches if URL changes"

  HOW TO CHANGE FOR INTERVIEW:
  - Pass any URL: JSONPlaceholder, your mock server, real API
  - Example: const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/todos")
  - If API needs headers/auth token — add headers inside the fetch call
  - CHANGE: add Authorization header like this:
    fetch(url, { headers: { Authorization: "Bearer " + token } })
*/

import { useState, useEffect } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);       // stores the response data
  const [loading, setLoading] = useState(true); // true while request is in flight
  const [error, setError] = useState(null);     // stores error message if failed

  useEffect(() => {
    if (!url) return; // if no URL passed — do nothing
    setLoading(true);

    fetch(url)
      .then((res) => {
        // CHANGE: update this check if your API returns errors differently
        if (!res.ok) throw new Error("Something went wrong");
        return res.json();
      })
      .then((data) => setData(data))       // success — store data
      .catch((err) => setError(err.message)) // failure — store error message
      .finally(() => setLoading(false));   // always runs — hide spinner

  }, [url]); // CHANGE: add more dependencies if needed

  return { data, loading, error };
};

export default useFetch;