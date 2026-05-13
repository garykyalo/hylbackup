import { useState } from "react";
import { W9Badge, CoiBadge, AgreementBadge } from "../../Helpers";
import UploadDocument from "./UploadFile";
import { handleDownload } from "../../../../../../Helpers/utils";
//─────────────────────────────────────────────────────────────────────────────────────────

//─────────────────────────────────────────────────────────────────────────────────────────

export default function DocumentCard({
  carrier,
  type,
}: {
  carrier: any;
  type: string;
}) {
  //─────────────────────────────────────────────────────────────────────────────────────────

  const [downloadingFile, setDownloadingFile] = useState(false);
  //─────────────────────────────────────────────────────────────────────────────────────────

  const docConfig = {
    w9: {
      label: "W-9",
      subLabel: "IRS W-9 Form",
      pathKey: "w9",
      badge: W9Badge,
      dateLabel: "W-9 Receive Date",
      filePath: carrier?.w9?.file_path,
      fileName: carrier?.w9?.file_name,
    },
    coi: {
      label: "Certificate of Insurance",
      subLabel: "COI Document",
      pathKey: "coi",
      badge: CoiBadge,
      dateLabel: "COI expiry Date",
      filePath: carrier?.coi?.file_path,
      fileName: carrier?.coi?.file_name,
    },
    agreement: {
      label: "Contract",
      subLabel: "Carrier Agreement",
      pathKey: "agreement",
      badge: AgreementBadge,
      dateLabel: "agreement Expiry",
      filePath: carrier?.agreement?.file_path,
      fileName: carrier?.agreement?.file_name,
    },
  } as const;

  type DocType = keyof typeof docConfig;
  //─────────────────────────────────────────────────────────────────────

  const {
    label,
    subLabel,
    badge: Badge,
    dateLabel,
    pathKey,
    filePath,
    fileName,
  } = docConfig[type as DocType];
  //─────────────────────────────────────────────────────────────────────
  const [showUpload, setShowUpload] = useState(!filePath);

  //────────────────────────────────────────────────────────────
  const handleDownloadFile = async () => {
    setDownloadingFile(true);
    try {
      await handleDownload(filePath, fileName);
    } finally {
      setDownloadingFile(false);
    }
  };
  //─────────────────────────────────────────────────────────────────────

  return (
    <>
      <div
        className="d-flex flex-column gap-2 p-3"
        style={{
          border: "0.5px solid #dee2e6",
          borderRadius: 10,
          backgroundColor: "#fff",
        }}
      >
        <div className="d-flex align-items-center gap-3">
          <div
            className="d-flex align-items-center justify-content-center rounded flex-shrink-0"
            style={{ width: 34, height: 34, backgroundColor: "#dcfce7" }}
          >
            <i
              className="bi bi-file-earmark-text"
              style={{ color: "#166534", fontSize: 15 }}
            />
          </div>
          <div className="flex-grow-1">
            <div
              className="fw-medium"
              style={{ fontSize: 13, color: "#1a3a5c" }}
            >
              {label}
            </div>
            <div className="text-muted" style={{ fontSize: 11 }}>
              {subLabel ?? `${label} `}
            </div>
          </div>
          <span>
            <Badge carrier={carrier} />
          </span>
        </div>
        {filePath && (
          <div className="d-flex gap-2 mt-1">
            <button
              className="btn btn-sm flex-fill d-flex align-items-center justify-content-center gap-2"
              style={{ fontSize: 12, border: "0.5px solid #dee2e6" }}
              onClick={handleDownloadFile}
              disabled={downloadingFile}
            >
              <i className="bi bi-download" />
              {downloadingFile ? "Downloading..." : "Download"}
            </button>
            {pathKey !== "agreement" && (
              <button
                className="btn btn-sm flex-fill d-flex align-items-center justify-content-center gap-2"
                style={{ fontSize: 12, border: "0.5px solid #dee2e6" }}
                onClick={() => setShowUpload(true)}
                disabled={showUpload}
              >
                <i className="bi bi-upload" />
                Upload New
              </button>
            )}
          </div>
        )}

        {showUpload && (
          <UploadDocument
            carrier={carrier}
            setShowUpload={setShowUpload}
            fileLabel={label}
            dateLabel={dateLabel}
            pathkey={pathKey}
          />
        )}
      </div>
    </>
  );
}
