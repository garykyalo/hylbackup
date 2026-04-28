import { createClient } from "@supabase/supabase-js";

// supabaseClient.js
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: { persistSession: true },
});
//──────────────  Invoke  Edge function ─────────────────────────
export const invokeFunction = async (payload: Record<string, any>) => {
  const { data, error } = await supabase.functions.invoke("api", {
    body: payload,
  });

  if (error) throw new Error(data?.error ?? error.message);
  return typeof data === "string" ? JSON.parse(data) : data;
};

//────────────── download Documents ─────────────────────────
export const handleDownload = async (filePath: string, fileName: string) => {
  const { data, error } = await supabase.storage
    .from("documents")
    .download(filePath);

  if (error) return;

  const url = URL.createObjectURL(data);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};

//────────────── upload Documents ─────────────────────────
export async function uploadDoc(file: File, folder: string) {
  const filePath = `${folder}/${Date.now()}-${file.name}`;
  const { data, error } = await supabase.storage
    .from("documents")
    .upload(filePath, file);
  if (error) {
    return null;
  }
  return data;
}

//───────────────────────────────────────────────────────────────────
