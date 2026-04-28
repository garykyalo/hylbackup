// Not sure I will need this, but let me just keep it here incase
import { useState } from "react";
import { useOrdersContext } from "../../../Context";

const { data: mockOrders = [] } = useOrdersContext();

const TABS = [
  "All",
  "In Transit",
  "Pending Carrier",
  "Pending Docs",
  "Delivered",
  "Cancelled",
] as const;
const countFor = (tab: (typeof TABS)[number]) =>
  tab === "All"
    ? mockOrders.length
    : mockOrders.filter((o) => o.status === tab).length;
export default function FilterTabs() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("All");
  const [search, setSearch] = useState("");
  // ───────────────────────────────────────────────────────────────────────
  const filtered = mockOrders.filter((o) => {
    const matchesTab = activeTab === "All" || o.status === activeTab;
    const matchesSearch = [
      o.id,
      o.customer,
      o.origin,
      o.destination,
      o.carrier,
    ].some((v) => v.toLowerCase().includes(search.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  return (
    <>
      {/* Tabs */}
      <div className="d-flex gap-1 flex-wrap mb-3">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="btn btn-sm d-flex align-items-center gap-1"
            style={{
              fontSize: "13px",
              fontWeight: activeTab === tab ? "600" : "400",
              backgroundColor: activeTab === tab ? "#1a3a5c" : "#f1f3f5",
              color: activeTab === tab ? "#fff" : "#495057",
              border: "none",
              borderRadius: "20px",
              padding: "5px 14px",
            }}
          >
            {tab}
            <span
              style={{
                fontSize: "11px",
                backgroundColor:
                  activeTab === tab ? "rgba(255,255,255,0.25)" : "#dee2e6",
                color: activeTab === tab ? "#fff" : "#6c757d",
                borderRadius: "20px",
                padding: "1px 7px",
                fontWeight: "500",
              }}
            >
              {countFor(tab)}
            </span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="mb-3" style={{ maxWidth: "340px" }}>
        <div className="input-group">
          <span className="input-group-text bg-white border-end-0">
            <i
              className="bi bi-search text-muted"
              style={{ fontSize: "13px" }}
            ></i>
          </span>
          <input
            type="text"
            className="form-control border-start-0 ps-0"
            placeholder="Search by order #, customer, city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ fontSize: "14px" }}
          />
        </div>
      </div>
    </>
  );
}
