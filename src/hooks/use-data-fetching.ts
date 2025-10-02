
'use client';

import { useState, useEffect } from 'react';

interface FetchResult<T> {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
}

/**
 * A custom React hook for fetching data from an API.
 *
 * @template T The expected type of the data to be fetched.
 * @param {string} url The URL to fetch data from.
 * @param {RequestInit} [options] Optional request options (e.g., method, headers).
 * @returns {FetchResult<T>} An object containing the fetched data, loading state, and any error.
 */
export function useDataFetching<T>(url: string, options?: RequestInit): FetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      // Skip fetching if the URL is not provided
      if (!url) {
        setIsLoading(false);
        return;
      }
      
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(url, options);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        setData(result);
      } catch (e) {
        setError(e as Error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]); // Only re-run the effect if the URL changes

  return { data, isLoading, error };
}
