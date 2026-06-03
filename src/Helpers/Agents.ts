import { supabase } from "./supabase";
import { useAuth } from "../pages/Auth/AuthContext";
import { useQuery } from "@tanstack/react-query";
// ────────────────────────────────────────────────────────────────
export const useAgentsContext = () => {
  const { profile } = useAuth();

  return useQuery({
    queryKey: ["agents"],
    queryFn: async () => {
      const query = supabase.from("agents").select("*, teams(name)");

      const { data, error } =
        profile?.role === "admin"
          ? await query
          : await query.eq("id", profile?.id);

      if (error) throw new Error(error.message);
      return data;
    },

    staleTime: Infinity,
    enabled: !!profile,
  });
};
// ─────────────────────────────────────────────────────────────────────

export const useTeamsContext = () => {
  const { profile } = useAuth();
  return useQuery({
    queryKey: ["teams"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("teams")
        .select("*, agents(id, name, status)")
        .is("deleted_at", null);
      if (error) throw new Error(error.message);
      return data;
    },
    staleTime: Infinity,
    enabled: profile?.role === "admin",
  });
};
// ─────────────────────────────────────────────────────────────────────
