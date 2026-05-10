import { supabase } from "./supabase";
import { useAuth } from "../pages/Auth/AuthContext";
import { useQuery } from "@tanstack/react-query";
//── Customers  ────────────────────────────────────────────────────────────

export const fetchClients = async (profile: any) => {
  let query = supabase.from("clients").select("*, agents(id, name)");
  if (profile.role !== "admin") {
    query = query.eq("agent", profile.id);
  }
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data;
};

//────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

export const useShippersContext = () => {
  const { profile } = useAuth();
  return useQuery({
    queryKey: ["clients"],
    queryFn: () => fetchClients(profile),
    staleTime: 1000 * 60 * 5,
    enabled: !!profile,
  });
};
