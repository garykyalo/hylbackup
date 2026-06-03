import { useState, useEffect } from "react";
import { SectionCard } from "../../../components/UIElements";
import { useNotesByOrderId } from "../../../../../Helpers/OrderNotes";

export default function OrderNotes({ order }: { order: any }) {
  const [, forceUpdate] = useState(0);
  const { notes, addNote, editNote, deleteNote, loadingAction } =
    useNotesByOrderId(order.id);

  const [noteText, setNoteText] = useState("");
  const [editingNote, setEditingNote] = useState<{
    id: string;
    original: string;
  } | null>(null);

  const isEditing = editingNote !== null;
  const isBusy = !!loadingAction;
  //─── Not important but Yoh──────────────────────────────────────────────────────────────────────────────────────
  const timeAgo = (date: string) => {
    const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days <= 10) return `${days}d ago`;
    return "long time ago";
  };
  const isRecent = (date: string) =>
    Date.now() - new Date(date).getTime() < 10 * 60 * 1000; // 10 minutes

  const hasRecentNotes = notes.some((n: any) => isRecent(n.created_at));

  useEffect(() => {
    if (!hasRecentNotes) return;
    const interval = setInterval(() => forceUpdate((n: any) => n + 1), 1000);
    return () => clearInterval(interval);
  }, [hasRecentNotes]);
  //─────────────────────────────────────────────────────────────────────────────────────────

  const handleStartEdit = (note: any) => {
    setEditingNote({ id: note.id, original: note.content });
    setNoteText(note.content);
  };

  const handleCancel = () => {
    setEditingNote(null);
    setNoteText("");
  };

  const handleSubmit = async () => {
    const trimmed = noteText.trim();
    if (!trimmed) return;

    if (isEditing) {
      await editNote(editingNote.id, trimmed);
    } else {
      await addNote(trimmed);
    }

    setNoteText("");
    setEditingNote(null);
  };

  const handleDelete = async (noteId: string) => {
    await deleteNote(noteId);
  };

  return (
    <SectionCard title="Internal Notes">
      {notes.length === 0 && (
        <p className="text-muted mb-3" style={{ fontSize: 13 }}>
          No notes yet.
        </p>
      )}

      {notes.map((note: any) => (
        <div
          key={note.id}
          className="mb-3 p-3 rounded"
          style={{
            backgroundColor: note.status === "error" ? "#fff3cd" : "#f8f9fa",
            border:
              editingNote?.id === note.id
                ? "0.5px solid #1a3a5c"
                : "0.5px solid #dee2e6",
          }}
        >
          <p className="mb-1" style={{ fontSize: 13, color: "#1a3a5c" }}>
            {note.content}
          </p>
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-muted" style={{ fontSize: 11 }}>
              created at :{timeAgo(note.created_at)}
            </span>

            <div className="d-flex gap-2">
              <span
                style={{
                  fontSize: 12,
                  color: isBusy ? "#aaa" : "#1a3a5c",
                  cursor: isBusy ? "not-allowed" : "pointer",
                }}
                onClick={() => !isBusy && handleStartEdit(note)}
              >
                <i className="bi bi-pencil me-1" /> Edit
              </span>
              <span
                style={{
                  fontSize: 12,
                  color: isBusy ? "#aaa" : "#dc3545",
                  cursor: isBusy ? "not-allowed" : "pointer",
                }}
                onClick={() => !isBusy && handleDelete(note.id)}
              >
                <i className="bi bi-trash me-1" /> Delete
              </span>
            </div>
          </div>
        </div>
      ))}

      <textarea
        className="form-control form-control-sm mb-2"
        rows={3}
        placeholder={
          isEditing ? "Edit your note..." : "Add an internal note..."
        }
        style={{ fontSize: 13, resize: "vertical" }}
        value={noteText}
        onChange={(e) => setNoteText(e.target.value)}
        disabled={isBusy}
      />
      <div className="d-flex justify-content-end gap-2">
        {isEditing && (
          <button
            className="btn btn-sm btn-outline-secondary"
            style={{ fontSize: 13 }}
            onClick={handleCancel}
            disabled={isBusy}
          >
            Cancel
          </button>
        )}
        <button
          className="btn btn-sm text-white"
          style={{ backgroundColor: "#1a3a5c", fontSize: 13 }}
          onClick={handleSubmit}
          disabled={!noteText.trim() || isBusy}
        >
          {isBusy ? (
            <span className="spinner-border spinner-border-sm me-1" />
          ) : isEditing ? (
            <>
              <i className="bi bi-check me-1" /> Save Note
            </>
          ) : (
            <>
              <i className="bi bi-plus me-1" /> Add Note
            </>
          )}
        </button>
      </div>
    </SectionCard>
  );
}
