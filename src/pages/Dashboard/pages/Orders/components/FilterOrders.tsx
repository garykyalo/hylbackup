import { useState } from "react";
import { useAuth } from "../../../../Auth/AuthContext";

export default function FilterSection({
  orders,
  range,
  agent,
  setRange,
  setAgent,
  onExport,
  fileteredtotal,
  search,
  setSearch,
}: {
  orders: any[];
  range: { start: string; end: string } | null;
  agent: string | null;
  setRange: React.Dispatch<
    React.SetStateAction<{ start: string; end: string } | null>
  >;
  setAgent: React.Dispatch<React.SetStateAction<string | null>>;
  onExport: () => void;
  fileteredtotal: number;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
}) {
  const [activeKey, setActiveKey] = useState("all");
  const [customRange, setCustomRange] = useState({ start: "", end: "" });
  const [agentSearch, setAgentSearch] = useState("");
  const [showAgentDropdown, setShowAgentDropdown] = useState(false);

  const { profile } = useAuth();
  const isAdmin = profile?.role === "admin";

  const agents = [...new Set(orders.map((o) => o.agent?.name).filter(Boolean))];

  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  const toDateStr = (year: number, month: number) =>
    `${year}-${pad(month + 1)}-01`;

  const months = [
    { label: "All", key: "all", range: null },
    ...Array.from({ length: 2 }, (_, i) => {
      const year = now.getFullYear();
      const month = now.getMonth() - i;
      const nextMonth = month + 1;
      return {
        label: new Date(year, month, 1).toLocaleString("en-US", {
          month: "long",
          year: "numeric",
        }),
        key: toDateStr(year, month).slice(0, 7),
        range: {
          start: toDateStr(year, month),
          end: toDateStr(year, nextMonth),
        },
      };
    }),
    { label: "Custom", key: "custom", range: null },
  ];

  const handleSelect = (m: (typeof months)[number]) => {
    setActiveKey(m.key);
    if (m.key === "custom") return;
    setRange(m.range);
  };

  const applyCustom = () => {
    if (!customRange.start || !customRange.end) return;
    const end = new Date(customRange.end);
    end.setDate(end.getDate() + 1);
    setRange({ start: customRange.start, end: end.toISOString().slice(0, 10) });
  };

  return (
    <div className="filter-section border rounded-3 overflow-visible">
      <div className="d-flex align-items-center gap-3 p-3 border-bottom filter-section-header flex-wrap">
        {/* Search */}
        <div className="position-relative filter-search-wrap">
          <i
            className="bi bi-search position-absolute text-secondary"
            style={{
              left: 10,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 11,
            }}
          />
          <input
            className="form-control form-control-sm rounded-pill ps-4"
            placeholder="Order # or customer…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Period pills */}
        <div className="d-flex align-items-center gap-2 flex-grow-1 justify-content-center flex-wrap">
          {months.map((m) => (
            <button
              key={m.key}
              onClick={() => handleSelect(m)}
              className={`filter-pill ${activeKey === m.key ? "active" : ""}`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Agent + actions */}
        {isAdmin && (
          <div className="d-flex align-items-center gap-3 flex-shrink-0">
            <div className="d-flex align-items-center gap-2">
              <span
                className="text-muted"
                style={{ fontSize: 11, textTransform: "uppercase" }}
              >
                Agent
              </span>
              <div className="position-relative">
                <input
                  className="form-control form-control-sm rounded-pill filter-agent-input"
                  placeholder="All Agents"
                  value={agentSearch}
                  onChange={(e) => {
                    setAgentSearch(e.target.value);
                    setShowAgentDropdown(true);
                  }}
                  onFocus={() => setShowAgentDropdown(true)}
                  onBlur={() =>
                    setTimeout(() => setShowAgentDropdown(false), 200)
                  }
                />
                {showAgentDropdown && (
                  <div className="filter-agent-dropdown">
                    <div
                      onMouseDown={() => {
                        setAgent(null);
                        setAgentSearch("");
                        setShowAgentDropdown(false);
                      }}
                      className={`filter-agent-option ${agent === null ? "active" : ""}`}
                    >
                      All Agents
                    </div>
                    {agents
                      .filter((a) =>
                        a.toLowerCase().includes(agentSearch.toLowerCase()),
                      )
                      .map((a) => (
                        <div
                          key={a}
                          onMouseDown={() => {
                            setAgent(a);
                            setAgentSearch(a);
                            setShowAgentDropdown(false);
                          }}
                          className={`filter-agent-option ${agent === a ? "active" : ""}`}
                        >
                          {a}
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>

            <span className="text-muted" style={{ fontSize: 12 }}>
              {fileteredtotal} orders
            </span>

            <button
              onClick={onExport}
              disabled={!range}
              className={`btn btn-sm ${range ? "btn-success" : "btn-secondary"}`}
              style={{ fontSize: 12 }}
            >
              Export CSV
            </button>
          </div>
        )}
      </div>

      {/* Custom range */}
      {activeKey === "custom" && (
        <div
          className="d-flex flex-wrap align-items-center gap-2 px-4 py-2 border-bottom bg-light"
          style={{ fontSize: 12 }}
        >
          <span className="text-muted">From</span>
          <input
            type="date"
            className="form-control form-control-sm w-auto"
            value={customRange.start}
            onChange={(e) =>
              setCustomRange((p) => ({ ...p, start: e.target.value }))
            }
          />
          <span className="text-muted">to</span>
          <input
            type="date"
            className="form-control form-control-sm w-auto"
            value={customRange.end}
            onChange={(e) =>
              setCustomRange((p) => ({ ...p, end: e.target.value }))
            }
          />
          <button onClick={applyCustom} className="btn btn-sm btn-dark px-3">
            Apply
          </button>
          <span
            className="text-muted"
            style={{ cursor: "pointer" }}
            onClick={() => {
              setActiveKey("all");
              setRange(null);
            }}
          >
            ✕ cancel
          </span>
        </div>
      )}
    </div>
  );
}
