import { useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

interface UseProtectedFetchResult<T> {
  data: T[];
  loading: boolean;
  userRole: string | null;
}

export function useProtectedFetch<T>(
  fetch: () => Promise<T[] | null | undefined>,
  requiredRole?: string
): UseProtectedFetchResult<T> {
  const { userRole, authLoading } = useAuth();
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (authLoading || !userRole) return;

    if (requiredRole && userRole !== requiredRole) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    (async () => {
      const result = await fetch();
      if (isMounted) {
        setData(result || []);
        setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [authLoading, userRole, fetch, requiredRole]);

  return { data, loading, userRole };
}