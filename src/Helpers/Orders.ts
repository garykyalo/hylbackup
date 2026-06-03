import { createQuery } from "./Cache";
import { supabase } from "./supabase";
import { useAuth } from "../pages/Auth/AuthContext";
//── orders ────────────────────────────────────────────────────────────
export const fetchOrders = async (agentId: string, orderId?: number) => {
  const { data, error } = await supabase.rpc("get_orders", {
    agent_id: agentId,
    order_id: orderId ?? null,
  });

  if (error) throw new Error(error.message);
  return data;
};

//──  use QUery Funtions───────────────────────
const useProfile = () => useAuth().profile?.id;
export const useOrdersContext = createQuery(
  ["orders"],
  fetchOrders,
  Infinity,
  useProfile,
);

export const useOrderById = (orderid: string) => {
  const { data: orders = [], isLoading, isFetched } = useOrdersContext();
  return {
    order: orders.find((o: any) => String(o.id) === String(orderid)),
    isLoading,
    isFetched,
  };
};
