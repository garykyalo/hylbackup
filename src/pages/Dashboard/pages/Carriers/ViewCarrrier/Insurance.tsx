import { SectionCard } from "../../../components/UIElements";
import {
  useCarrierInsurance,
  useCarrierByUsdot,
  addToCache,
} from "../../../Context";
import { useParams } from "react-router-dom";
import {
  handleDownload,
  uploadDoc,
  invokeFunction,
} from "../../../../../Helpers/utils";
import { DataState } from "../../../components/LoadState";
import { DocRow } from "./HistoryCard";
import { useState } from "react";
import { UploadCard } from "./UploadCard";

import { useQueryClient } from "@tanstack/react-query";

export default function Insurance() {
  const { usdot } = useParams();
  const { carrier } = useCarrierByUsdot(usdot!);
  const { coidata, isLoading } = useCarrierInsurance(carrier.id);
  const [date, setDate] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const today = new Date().toISOString().split("T")[0];
  const queryClient = useQueryClient();
  const [error, setError] = useState("");

  // ──────────Handle SUbmit ─────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    if (!file || !date) return;
    try {
      const uploaddata = await uploadDoc(file, "coi");
      if (!uploaddata) throw new Error("File upload failed.");

      const result = await invokeFunction({
        action: "add_insurance",
        data: {
          carrier_id: carrier.id,
          expiration_date: date,
          file_path: uploaddata.path,
          file_id: uploaddata.id,
          file_name: file.name,
        },
      });

      addToCache(queryClient, ["carrierinsurance"], result);
      queryClient.invalidateQueries({ queryKey: ["carriers"] });
    } catch (err: any) {
      setError(err.message ?? "Something went wrong.");
    }
  };
  // ───────────────────────────────────────────────────────────────────────

  return (
    <div className="row g-3">
      <div className="col-12 col-lg-7">
        <SectionCard title="COI History">
          {!coidata || isLoading ? (
            <DataState
              isLoading={isLoading}
              data={coidata}
              title="COI Details"
            />
          ) : coidata.length === 0 ? (
            <p className="text-muted small mb-3">No COI History.</p>
          ) : (
            coidata.map((coi, index) => (
              <DocRow
                key={coi.id}
                icon="bi-file-earmark-pdf"
                title={coi.file_name}
                meta={`Exp: ${coi.expiration_date} · Uploaded: ${coi.uploaded_at?.slice(0, 10)}`}
                isCurrent={index === 0}
                onDownload={() => handleDownload(coi.file_path, coi.file_name)}
              />
            ))
          )}
        </SectionCard>
      </div>
      <div className="col-12 col-lg-5">
        <SectionCard title="Upload new COI">
          <UploadCard
            fileLabel="Upload COI"
            dateLabel="COI Expiry Date"
            date={date}
            minDate={today}
            onDateChange={setDate}
            onFileChange={setFile}
            onSubmit={handleSubmit}
            buttontitle="Upload COI"
          />
        </SectionCard>
      </div>
    </div>
  );
}
