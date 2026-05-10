import { useQuery } from "@tanstack/react-query";
import { supabase } from "./supabase";
import { useAuth } from "../pages/Auth/AuthContext";
//── orders ────────────────────────────────────────────────────────────
export const fetchOrders = async (agentId: string, role: string) => {
  let query = supabase
    .from("orders")
    .select(
      "*, clients(*), order_items(*), order_documents(*), route_cache!route_hash(*), agents(id, name), carriers(id, carrier_name)",
    );

  if (role !== "admin") {
    query = query.eq("agent", agentId);
  }

  const { data, error } = await query;

  if (error) throw new Error(error.message);
  return data;
};
//──  use QUery Funtions───────────────────────
export const useOrdersContext = () => {
  const { profile } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ["orders"],
    queryFn: () => fetchOrders(profile.id, profile.role),
    select: (data) =>
      data
        .map((order) => {
          const agreements = order.order_agreements ?? [];

          const latest = (type: string) =>
            agreements
              .filter((a: any) => a.agreement_type === type)
              .sort(
                (a: any, b: any) => +new Date(b.sent_at) - +new Date(a.sent_at),
              )[0] ?? null;

          return {
            ...order,
            shipper_agreement: latest("shipper"),
            ratecon_agreement: latest("ratecon"),
          };
        })
        .sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at)),
    staleTime: 1000 * 60 * 5,
    enabled: !!profile?.id,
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
