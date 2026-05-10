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

  const agents = [
    ...new Set(orders.map((o) => o.agents?.name).filter(Boolean)),
  ];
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
    <div className="bg-[#f4f6f9] border rounded-xl overflow-visible text-[13px]">
      <div className="flex items-center gap-3 p-3 bg-[#eef0f3] border-b">
        {/* Search */}
        <div className="relative w-56 shrink-0">
          <svg
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400"
            fill="none"
            viewBox="0 0 16 16"
          >
            <circle
              cx="6.5"
              cy="6.5"
              r="5.5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M11 11l3 3"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <input
            className="w-full pl-8 pr-3 py-1.5 rounded-full border text-xs bg-white text-gray-600"
            placeholder="Order # or customer…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Period pills */}
        <div className="flex items-center gap-2 flex-1 justify-center">
          {months.map((m) => (
            <button
              key={m.key}
              onClick={() => handleSelect(m)}
              className={`px-3 py-1.5 rounded-full border text-xs ${
                activeKey === m.key
                  ? "bg-[#1a3a5c] text-white border-[#1a3a5c]"
                  : "bg-white text-gray-600"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Agent + actions */}
        {isAdmin && (
          <div className="flex items-center gap-3 shrink-0">
            <div className="relative flex items-center gap-2">
              <span className="text-[11px] uppercase text-gray-500">Agent</span>
              <div className="relative">
                <input
                  className="px-3 py-1.5 rounded-full border text-xs cursor-pointer bg-white text-gray-600 w-32"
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
                  <div
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      zIndex: 9999,
                      width: "12rem",
                    }}
                    className="bg-white border rounded-lg shadow-md text-xs"
                  >
                    <div
                      onMouseDown={() => {
                        setAgent(null);
                        setAgentSearch("");
                        setShowAgentDropdown(false);
                      }}
                      className={`px-3 py-2 cursor-pointer hover:bg-gray-50 ${agent === "all" ? "text-[#1a3a5c] font-medium" : "text-gray-600"}`}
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
                          className={`px-3 py-2 cursor-pointer hover:bg-gray-50 ${agent === a ? "text-[#1a3a5c] font-medium" : "text-gray-600"}`}
                        >
                          {a}
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>

            <span className="text-xs text-gray-500">
              {fileteredtotal} orders
            </span>
            <button
              onClick={onExport}
              disabled={!range}
              className={`text-white text-xs px-3 py-2 rounded-md ${
                range
                  ? "bg-green-700 cursor-pointer"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              Export CSV
            </button>
          </div>
        )}
      </div>

      {/* Custom range */}
      {activeKey === "custom" && (
        <div className="flex flex-wrap items-center gap-2 px-5 py-2 bg-slate-100 border-b text-xs">
          <span className="text-gray-500">From</span>
          <input
            type="date"
            value={customRange.start}
            onChange={(e) =>
              setCustomRange((p) => ({ ...p, start: e.target.value }))
            }
          />
          <span className="text-gray-500">to</span>
          <input
            type="date"
            value={customRange.end}
            onChange={(e) =>
              setCustomRange((p) => ({ ...p, end: e.target.value }))
            }
          />
          <button
            onClick={applyCustom}
            className="bg-[#1a3a5c] text-white px-3 py-1 rounded"
          >
            Apply
          </button>
          <span
            className="text-gray-500 cursor-pointer"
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
