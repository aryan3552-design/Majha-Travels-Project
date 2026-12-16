import { useEffect, useState } from "react";

// Page khulte hi data lane ke liye. fetcher component ke bahar bana function hona chahiye.
export function useFetch(fetcher) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false; // page band ho gaya to purana jawab ignore karo

    fetcher()
      .then((result) => !ignore && setData(result))
      .catch((err) => !ignore && setError(err.message));

    return () => {
      ignore = true;
    };
  }, [fetcher, attempt]);

  function retry() {
    setError("");
    setAttempt((n) => n + 1);
  }

  return { data, setData, error, loading: data === null && !error, retry };
}
