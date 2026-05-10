import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { SectionCard } from "../../../components/UIElements";
import { useCarrierByUsdot } from "../../../../../Helpers/Carriers";
import { updateCache } from "../../../../../Helpers/Cache";
import {
  handleDownload,
  uploadDoc,
  invokeFunction,
} from "../../../../../Helpers/utils";
import { UploadCard } from "./UploadCard";
import { DocRow } from "./HistoryCard";

type DocType = "coi" | "w9";

const CONFIG: Record<
  DocType,
  {
    title: string;
    historyTitle: string;
    uploadTitle: string;
    fileLabel: string;
    dateLabel: string;
    hasExpiry: boolean;
  }
> = {
  coi: {
    title: "COI",
    historyTitle: "COI History",
    uploadTitle: "Upload New COI",
    fileLabel: "Upload COI",
    dateLabel: "Expiry Date",
    hasExpiry: true,
  },
  w9: {
    title: "W9",
    historyTitle: "W9 Document",
    uploadTitle: "Upload W9",
    fileLabel: "Upload W9",
    dateLabel: "Date Received",
    hasExpiry: false,
  },
};

export default function DocumentSection({ type }: { type: DocType }) {
  const { usdot } = useParams();
  const { carrier } = useCarrierByUsdot(usdot!);
  const queryClient = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const [date, setDate] = useState("");
  const today = new Date().toISOString().split("T")[0];

  const cfg = CONFIG[type];
  const docs: any[] =
    type === "coi" ? (carrier?.cois ?? []) : carrier?.w9 ? [carrier.w9] : [];

  const handleSubmit = async () => {
    if (!file) return;
    const uploaddata = await uploadDoc(file, type);
    if (!uploaddata) throw new Error("File upload failed.");
    const result = await invokeFunction({
      action: "add_document",
      data: {
        carrier_id: carrier.id,
        type,
        file_path: uploaddata.path,
        file_id: uploaddata.id,
        file_name: file.name,
        ...(cfg.hasExpiry && date
          ? { expiration_date: date }
          : { received_date: date }),
      },
    });
    updateCache(queryClient, ["carriers"], result);
  };

  return (
    <div className="row g-3">
      <div className="col-12 col-lg-7">
        <SectionCard title={cfg.historyTitle}>
          {docs.length === 0 ? (
            <p className="text-muted small mb-0">No {cfg.title} history.</p>
          ) : (
            docs.map((doc, i) => (
              <DocRow
                key={doc.id}
                icon="bi-file-earmark-pdf"
                title={doc.file_name}
                meta={`${cfg.hasExpiry ? `Exp: ${doc.expiration_date} · ` : ""}Uploaded: ${doc.uploaded_at?.slice(0, 10)}`}
                isCurrent={i === 0}
                onDownload={() => handleDownload(doc.file_path, doc.file_name)}
              />
            ))
          )}
        </SectionCard>
      </div>
      <div className="col-12 col-lg-5">
        <SectionCard title={cfg.uploadTitle}>
          <UploadCard
            fileLabel={cfg.fileLabel}
            dateLabel={cfg.dateLabel}
            date={date}
            minDate={cfg.hasExpiry ? today : undefined}
            maxDate={!cfg.hasExpiry ? today : undefined}
            onDateChange={setDate}
            onFileChange={setFile}
            onSubmit={handleSubmit}
            buttontitle={`Upload ${cfg.title}`}
          />
        </SectionCard>
      </div>
    </div>
  );
}
