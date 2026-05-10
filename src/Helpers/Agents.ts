import { supabase } from "./supabase";
import { useAuth } from "../pages/Auth/AuthContext";
import { useQuery } from "@tanstack/react-query";

// ────────────────────────────────────────────────────────────────
const useAdminQuery = (key: string, table: string) => {
  const { profile } = useAuth();
  return useQuery({
    queryKey: [key],
    queryFn: async () => {
      const { data, error } = await supabase.from(table).select("*");
      if (error) throw new Error(error.message);
      return data;
    },
    staleTime: Infinity,
    enabled: profile?.role === "admin",
  });
};
// ────────────────────────────────────────────────────────────────────

export const useAgentsContext = () => useAdminQuery("agents", "agents");
export const useTeamsContext = () => useAdminQuery("teams", "teams");
// ─────────────────────────────────────────────────────────────────────
