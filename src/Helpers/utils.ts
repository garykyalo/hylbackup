import { supabase } from "./supabase";
import { QueryClient, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

//──────────────  Invoke  Edge function ─────────────────────────
export const invokeFunction = async (payload: Record<string, any>) => {
  const { data, error } = await supabase.functions.invoke("api", {
    body: payload,
  });

  if (error) {
    const body = await error.context.json();
    throw new Error(body?.error ?? error.message);
  }
  return typeof data === "string" ? JSON.parse(data) : data;
};
//────────────────────────────────────────────────────────────────────────────
/**
 * Prepends a new item to the top of the cached list.
 */
export const addToCache = (
  queryClient: QueryClient,
  queryKey: string[],
  result: any,
) => {
  queryClient.setQueryData(queryKey, (old: any[] = []) => [result, ...old]);
  queryClient.invalidateQueries({ queryKey });
};

/**
 * Replaces an existing item in the cached list by id.
 */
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

/**
 * Removes an existing item  from the cached list by id.
 */
export const useRemoveFromCache = () => {
  const queryClient = useQueryClient();
  return (queryKey: string[], id: any) =>
    queryClient.setQueryData(queryKey, (old: any[] = []) =>
      old.filter((item) => item.id !== id),
    );
};
//────────────────────────────────────────────────────────────────────────────
/**
 * Generic action hook — invokes an edge function, updates the query cache,
 * and tracks loading state. Pass the query key for the data you want updated.
 */

export const useAction = (queryKey: string[]) => {
  const queryClient = useQueryClient();
  const [loadingAction, setLoadingAction] = useState<string | null>(null);
  //─────────────────────────────────────────────────────────────────────────
  const handleAction = async (
    action: string,
    data: any,
    loadingKey: string,
    cacheAction: "update" | "add" = "update",
  ) => {
    setLoadingAction(loadingKey);

    try {
      const result = await invokeFunction({ action, data });
      cacheAction === "add"
        ? addToCache(queryClient, queryKey, result)
        : updateCache(queryClient, queryKey, result);
      return result;
    } catch (err) {
      throw err;
    } finally {
      setLoadingAction(null);
    }
  };
  //───────────────────────────────────────────────────────────────────
  return { handleAction, loadingAction, setLoadingAction };
};
//────────────── invvalidate Queries─────────────────────────
export const useInvalidate = () => {
  const queryClient = useQueryClient();
  return (keys: string[]) =>
    keys.forEach((key) => queryClient.invalidateQueries({ queryKey: [key] }));
};
//────────────── download Documents ─────────────────────────
export const handleDownload = async (filePath: string, fileName: string) => {
  const { data, error } = await supabase.storage
    .from("documents")
    .download(`${filePath}?t=${Date.now()}`);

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
export async function uploadDoc(
  file: File,
  pathkey: "w9" | "coi" | "agreement",
  carrier: any,
) {
  const timestamp = Date.now();
  const fileName = `usdot_${carrier.usdot}_${pathkey}_${timestamp}`;

  const filePath = `${pathkey}/${fileName}`; // ← type as folder
  const { data, error } = await supabase.storage
    .from("documents")
    .upload(filePath, file);

  if (error) return null;
  return { ...data, displayName: fileName };
}

//───────────────────────────────────────────────────────────────────
