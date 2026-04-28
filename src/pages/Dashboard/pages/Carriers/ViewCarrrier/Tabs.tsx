import { useState } from "react";
import CarrierProfile from "./Profile";
import Insurance from "./Insurance";
import CarrierOrders from "./CarrierOrders";
import W9 from "./W9";
import CarrierAgreements from "./Agreements";
import { useCarrierByUsdot } from "../../../Context";
import { useParams } from "react-router-dom";
import { getCoiStatus } from "../Helpers";

const tabs = [
  {
    key: "info",
    label: "Profile & Contacts",
    icon: "bi-person-lines-fill",
    content: <CarrierProfile />,
  },
  {
    key: "insurance",
    label: "Insurance",
    icon: "bi-shield-check",
    content: <Insurance />,
  },
  {
    key: "w9",
    label: "W9",
    icon: "bi-file-earmark-text",
    content: <W9 />,
  },
  {
    key: "agreements",
    label: "Agreements",
    icon: "bi-file-earmark-richtext",
    content: <CarrierAgreements />,
  },
  {
    key: "orders",
    label: "Orders",
    icon: "bi-box-seam",
    content: <CarrierOrders />,
  },
] as const;

type Tab = (typeof tabs)[number]["key"];

function isW9Missing(carrier: any): boolean {
  return !carrier?.w9_path && !carrier?.w9_file_name;
}

export default function Tabs() {
  const [activeTab, setActiveTab] = useState<Tab>("info");
  const { usdot } = useParams();
  const carrier = useCarrierByUsdot(usdot!);
  const { coistatus } = getCoiStatus(carrier?.carrier);
  const showCOIAlert = coistatus !== "valid";
  const showW9Alert = isW9Missing(carrier?.carrier);

  return (
    <>
      <div className="d-flex gap-1 mb-3 flex-wrap">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const showBadge =
            (tab.key === "insurance" && showCOIAlert) ||
            (tab.key === "w9" && showW9Alert);

          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="btn btn-sm d-flex align-items-center gap-2 position-relative"
              style={{
                fontSize: "13px",
                fontWeight: isActive ? "600" : "400",
                backgroundColor: isActive ? "#1a3a5c" : "#f1f3f5",
                color: isActive ? "#fff" : "#495057",
                border: "none",
                borderRadius: "20px",
                padding: "6px 16px",
              }}
            >
              <i className={`bi ${tab.icon}`} />
              {tab.label}
              {showBadge && (
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: "600",
                    backgroundColor: "#dc3545",
                    color: "#fff",
                    borderRadius: "10px",
                    padding: "1px 6px",
                    lineHeight: "1.4",
                    whiteSpace: "nowrap",
                  }}
                >
                  {tab.key === "insurance" ? "Add COI" : "Add W9"}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {tabs.find((t) => t.key === activeTab)?.content}
    </>
  );
}
