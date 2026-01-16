import { useCallback, useState } from "react";

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

interface FetchOptions<T> {
  method?: HttpMethod;
  body?: T;
  headers?: HeadersInit;
}

export function useFetch() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(
    async <TResponse, TBody = undefined>(
      url: string,
      options: FetchOptions<TBody> = {}
    ): Promise<TResponse> => {
      const { method = "GET", body, headers } = options;

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, {
          method,
          headers: { "Content-Type": "application/json", ...headers },
          body: body ? JSON.stringify(body) : undefined,
        });

        if (!response.ok)
          throw new Error(`Request failed (${response.status})`);
        return (await response.json()) as TResponse;
      } catch (err) {
        setError((err as Error).message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { fetchData, loading, error };
}
