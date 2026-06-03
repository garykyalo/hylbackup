import { useQuery } from "@tanstack/react-query";

//──  createQuery helper ─────────────────────────
export const createQuery =
  <T>(
    queryKey: string[],
    queryFn: (args?: any) => Promise<T>,
    staleTime = Infinity,
    getArgs?: () => any,
  ) =>
  () => {
    const args = getArgs?.();
    const { data, isLoading, isFetched } = useQuery({
      // ← add isFetched
      queryKey: getArgs ? [...queryKey, args] : queryKey,
      queryFn: () => queryFn(args),
      staleTime,
      enabled: getArgs ? !!args : true,
    });
    return { data, isLoading, isFetched };
  };
//── update Cache ───────────────────────────────────────────────────────
