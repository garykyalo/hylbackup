import { useQuery, QueryClient } from "@tanstack/react-query";
import { supabase } from "../../Helpers/utils";
import { useEffect } from "react";
import { useAuth } from "../Auth/AuthContext";

//── update Cache ───────────────────────────────────────────────────────
export const addToCache = (
  queryClient: QueryClient,
  queryKey: string[],
  result: any,
) => {
  queryClient.setQueryData(queryKey, (old: any[] = []) => [result, ...old]);
  queryClient.invalidateQueries({ queryKey });
};

export const updateCache = (
  queryClient: QueryClient,
  queryKey: string[],
  result: any,
) => {
  queryClient.setQueryData(queryKey, (old: any[] = []) =>
    old.map((item) => (item.id === result.id ? result : item)),
  );
  queryClient.invalidateQueries({ queryKey });
};
//── real time cache updates ────────────────────────────────────────────────────────────
export const useRealtimeInvalidate = (
  table: string,
  queryKey: string[],
  queryClient: QueryClient,
) => {
  useEffect(() => {
    const channel = supabase
      .channel(`realtime_${table}`)
      .on("postgres_changes", { event: "*", schema: "public", table }, () => {
        queryClient.invalidateQueries({ queryKey });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    }; // sync, no await
  }, []);
};
//── Carriers ────────────────────────────────────────────────────────────
export const fetchCarriers = async () => {
  const { data, error } = await supabase
    .from("carriers")
    .select(
      `
      *,
      carrier_coi (expiration_date),
      carrier_agreements (*)
    `,
    )
    .order("uploaded_at", { referencedTable: "carrier_coi", ascending: false })
    .limit(1, { referencedTable: "carrier_coi" })
    .order("sent_at", {
      referencedTable: "carrier_agreements",
      ascending: false,
    })
    .limit(1, { referencedTable: "carrier_agreements" });

  if (error) {
    throw new Error(error.message);
  }
  return data;
};

//── carrier insurance  ────────────────────────────────────────────────────────────
const fetchCoi = async (carrier_id: string) => {
  const { data, error } = await supabase
    .from("carrier_coi")
    .select("*")
    .eq("carrier_id", carrier_id);

  if (error) throw new Error(error.message);
  return data;
};

export const useCarrierInsurance = (carrier_id: string) => {
  const { data: coidata, isLoading } = useQuery({
    queryKey: ["carrierinsurance", carrier_id],
    queryFn: () => fetchCoi(carrier_id),
    staleTime: 1000 * 60 * 5,
  });

  return { coidata, isLoading };
};
//── orders ────────────────────────────────────────────────────────────
export const fetchOrders = async (agentId: string) => {
  const { data, error } = await supabase
    .from("orders")
    .select(
      "*, shippers(*), order_items(*), order_agreements(*), route_cache!route_hash(*)",
    )
    .eq("agent", agentId);
  if (error) throw new Error(error.message);
  return data;
};

//── Customers  ────────────────────────────────────────────────────────────

export const fetchShippers = async () => {
  const { data, error } = await supabase.from("shippers").select("*");

  if (error) throw new Error(error.message);
  return data;
};

//──  createQuery helper ─────────────────────────
const createQuery =
  <T,>(
    queryKey: string[],
    queryFn: () => Promise<T>,
    staleTime = 1000 * 60 * 5,
  ) =>
  () => {
    const { data, isLoading } = useQuery({ queryKey, queryFn, staleTime });
    return { data, isLoading };
  };
//──  use QUery Funtions───────────────────────
export const useCarriersContext = createQuery(["carriers"], fetchCarriers);
export const useShippersContext = createQuery(["shippers"], fetchShippers);

export const useCarrierByUsdot = (usdot: string) => {
  const { data: carriers = [], isLoading } = useCarriersContext();
  return { carrier: carriers.find((c) => c.usdot === usdot), isLoading };
};

export const useCarrierById = (id: number) => {
  const { data: carriers = [], isLoading } = useCarriersContext();
  return { carrier: carriers.find((c) => c.id === id), isLoading };
};

//──  use QUery Funtions───────────────────────
export const useOrdersContext = () => {
  const { session } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ["orders"],
    queryFn: () => fetchOrders(session!.user.id),
    staleTime: 1000 * 60 * 5,
    enabled: !!session?.user?.id,
  });
  return { data, isLoading };
};

export const useOrderById = (orderid: string) => {
  const { data: orders = [], isLoading } = useOrdersContext();
  return {
    order: orders.find((o) => String(o.id) === String(orderid)),
    isLoading,
  };
};
