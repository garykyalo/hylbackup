import { supabase } from "./supabase";
import { createQuery } from "./Cache";
//── Carriers ────────────────────────────────────────────────────────────
export const fetchCarriers = async () => {
  const { data, error } = await supabase.rpc("get_carriers");
  if (error) throw new Error(error.message);

  return data;
};
//────────────────────────────────────────────────────────────────────────────────
export const useCarriersContext = createQuery(["carriers"], fetchCarriers);
//────────────────────────────────────────────────────────────────────────────────
export const useCarrierByUsdot = (usdot: string) => {
  const { data: carriers = [], isLoading } = useCarriersContext();
  return { carrier: carriers.find((c: any) => c.usdot === usdot), isLoading };
};
//────────────────────────────────────────────────────────────────────────────────
export const useCarrierById = (id: number) => {
  const { data: carriers = [], isLoading } = useCarriersContext();
  return { carrier: carriers.find((c: any) => c.id === id), isLoading };
};
