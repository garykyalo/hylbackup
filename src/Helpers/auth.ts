import { supabase } from "./supabase";
//////////////////////////
export const handleLogin = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) return { user: null, error: error.message };

  return { user: data.user, error: null };
};

////////////////////////////////////////////////////////////////////////////////
export const SetPassword = async (password: string, username: string) => {
  const { data, error } = await supabase.auth.updateUser({
    password: password,
    data: { username: username, status: "active" },
  });

  if (error) return { success: false, error: error.message };

  return { success: true };
};
////////////////////////////////////////////////////////////////////////////////////
