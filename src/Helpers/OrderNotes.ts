import { supabase } from "./supabase";
import { createQuery } from "./Cache";
import { useAction } from "./utils";

export const fetchOrderNotes = async () => {
  const { data, error } = await supabase.from("order_notes").select("*");
  if (error) throw new Error(error.message);
  return data;
};

export const useOrderNotesContext = createQuery(
  ["order_notes"],
  fetchOrderNotes,
  Infinity,
);

export const useNotesByOrderId = (orderId: string) => {
  const { data: notes = [], isLoading, isFetched } = useOrderNotesContext();
  const { handleAction, loadingAction } = useAction(["order_notes"]);

  const addNote = (content: string) =>
    handleAction(
      "add_order_note",
      { order_id: orderId, content },
      "add",
      "add",
    );

  const editNote = (noteId: string, content: string) =>
    handleAction("edit_order_note", { id: noteId, content }, noteId, "update");

  const deleteNote = (noteId: string) =>
    handleAction("delete_order_note", { id: noteId }, noteId, "update");

  return {
    notes: notes.filter((n: any) => String(n.order_id) === String(orderId)),
    isLoading,
    isFetched,
    loadingAction,
    addNote,
    editNote,
    deleteNote,
  };
};
