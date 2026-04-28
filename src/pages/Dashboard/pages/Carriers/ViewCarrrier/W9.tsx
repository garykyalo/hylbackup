import { useCarrierByUsdot, updateCache } from "../../../Context";
import { useParams } from "react-router-dom";
import { DocRow } from "./HistoryCard";
import { DataState } from "../../../components/LoadState";
import {
  handleDownload,
  uploadDoc,
  invokeFunction,
} from "../../../../../Helpers/utils";
import { UploadCard } from "./UploadCard";
import { useState } from "react";

import { useQueryClient } from "@tanstack/react-query";
import { SectionCard } from "../../../components/UIElements";
export default function W9() {
  const queryClient = useQueryClient();
  const { usdot } = useParams();
  const { carrier, isLoading } = useCarrierByUsdot(usdot!);
  const [date, setDate] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const today = new Date().toISOString().split("T")[0];

  //──────────────  Handle submit ─────────────────────────
  const handleSubmit = async () => {
    if (!file || !date) return;
    const uploaddata = await uploadDoc(file, "w9");
    if (!uploaddata) throw new Error("File upload failed.");
    const payload = {
      action: "add_W9",
      data: {
        id: carrier.id,
        w9_path: uploaddata.path,
        w9_received_date: date,
        w9_file_name: file.name,
      },
    };
    const result = await invokeFunction(payload);

    updateCache(queryClient, ["carriers"], result);
  };

  return (
    <div className="row g-3">
      <div className="col-12 col-lg-7">
        <SectionCard title="W9 Document">
          {!carrier || !carrier.w9_path || isLoading ? (
            <DataState
              isLoading={isLoading}
              data={!carrier.w9_path}
              title="Carrier"
            />
          ) : (
            <DocRow
              key={carrier.id}
              icon="bi-file-earmark-pdf"
              title={carrier.w9_file_name}
              meta={`Date Received: ${carrier.w9_received_date?.slice(0, 10)}`}
              isCurrent={true}
              onDownload={() =>
                handleDownload(carrier.w9_path, carrier.w9_file_name)
              }
            />
          )}
        </SectionCard>
      </div>
      <div className="col-12 col-lg-5">
        <SectionCard title="Upload W9">
          <UploadCard
            fileLabel="Upload W9"
            dateLabel="W9 Receive Date"
            date={date}
            minDate={today}
            maxDate={today}
            defaultValue={today}
            onDateChange={setDate}
            onFileChange={setFile}
            onSubmit={handleSubmit}
            buttontitle="Upload W9"
          />
        </SectionCard>
      </div>
    </div>
  );
}
