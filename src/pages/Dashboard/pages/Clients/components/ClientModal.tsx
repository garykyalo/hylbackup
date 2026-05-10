import { useState } from "react";
import ViewClient from "./ViewClient";
import AddClient from "./AddClient";

export default function ClientModal({
  client,
  onClose,
}: {
  client: any;
  onClose: () => void;
}) {
  const [mode, setMode] = useState<"add" | "view" | "edit">(
    client ? "view" : "add",
  );

  return (
    <div className="overlay">
      <div
        className="modal-box bg-white p-4"
        onClick={(e) => e.stopPropagation()}
      >
        {mode === "view" ? (
          <ViewClient client={client} onEdit={() => setMode("edit")} />
        ) : (
          <AddClient client={client} mode={mode} onClose={onClose} />
        )}
      </div>
    </div>
  );
}
