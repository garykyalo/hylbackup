import { useQuery } from "@tanstack/react-query";

//──  createQuery helper ─────────────────────────
export const createQuery =
  <T>(
    queryKey: string[],
    queryFn: () => Promise<T>,
    staleTime = 1000 * 60 * 5,
  ) =>
  () => {
    const { data, isLoading } = useQuery({ queryKey, queryFn, staleTime });
    return { data, isLoading };
  };
//── update Cache ───────────────────────────────────────────────────────
