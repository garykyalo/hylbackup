import { useNavigate } from "react-router-dom";
import TableLayout from "../../../components/TableLayout";
import { useOrdersContext } from "../../../../../Helpers/Orders";
import { getOrderColumns } from "./ordersColumns";
import PageHeader from "../../../components/PageHeader";
import FilterSection from "./FilterOrders";
import { useState } from "react";

export default function OrdersHome() {
  const navigate = useNavigate();
  // ───────────────────────────────────────────────────────────────────────
  const { data: orders = [] } = useOrdersContext();

  // ───────────────────────────────────────────────────────────────────────
  const [range, setRange] = useState<{ start: string; end: string } | null>(
    null,
  );
  const [agent, setAgent] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  // ───────────────────────────────────────────────────────────────────────
  const filteredOrders = search
    ? orders.filter(
        (o: any) =>
          o.id?.toString().includes(search) ||
          o.shippers?.name?.toLowerCase().includes(search.toLowerCase()),
      )
    : orders.filter((o: any) => {
        const inRange =
          !range || (o.created_at >= range.start && o.created_at < range.end);
        const inAgent = !agent || o.agents?.name === agent;
        return inRange && inAgent;
      });

  // ──────── Download file───────────────────────────────────────────────────────────────
  const handleExport = () => {
    const exportOrders: Record<string, any>[] = filteredOrders.map(
      (o: any) => ({
        "Order Creation Date": o.created_at?.slice(0, 10),
        "Ratecon  Status": o.ratecon_agreement?.status || "not sent",
        "Shipper  Status": o.shipper_agreement?.status || "not sent",
        "Order Number": o.order_number,
        "Client Name": o.shippers?.name,
        "Agent Name": o.agents?.name,
        "Carrier Name": o.carriers?.carrier_name,
        "Total Tariff": o.total_tariff,
        "Carrier Pay": o.carrier_pay,
        "Broker Fee": o.broker_fee,
        "Pickup Date": o.eta_pickup,
        "Delivery Date": o.eta_delivery,
        "Dispatch Date": o.dispatch_date,
        "Commission Paid": o.commission_paid ? "Yes" : "No",
      }),
    );

    const headers = Object.keys(exportOrders[0]);
    const rows = exportOrders.map((row) =>
      headers.map((h) => `"${row[h] ?? ""}"`).join(","),
    );
    const csv = [headers.join(","), ...rows].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `orders_${range?.start}_to_${range?.end}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ───────────────────────────────────────────────────────────────────────

  const columns = getOrderColumns(navigate);

  // ───────────────────────────────────────────────────────────────────────
  return (
    <>
      <PageHeader
        title="Orders"
        description="Track and manage all freight orders."
        buttonLabel="New Order"
        onButtonClick={() => navigate("/dashboard/orders/create")}
      />
      <FilterSection
        orders={orders}
        range={range}
        setRange={setRange}
        agent={agent}
        setAgent={setAgent}
        onExport={handleExport}
        fileteredtotal={filteredOrders.length}
        search={search}
        setSearch={setSearch}
      />
      {/* Table */}
      <TableLayout rows={filteredOrders} columns={columns} title="Orders" />
    </>
  );
}
