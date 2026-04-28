export default function StatsCard() {
  const stats = [
    {
      label: "Active Orders",
      value: 12,
      icon: "bi bi-box-seam-fill",
      style: "icon-blue",
    },
    {
      label: "Pending Documents",
      value: 3,
      icon: "bi bi-pen-fill",
      style: "icon-yellow",
    },
    {
      label: "Carriers Assigned",
      value: 8,
      icon: "bi bi-truck-front-fill",
      style: "icon-green",
    },
    {
      label: "Open Leads",
      value: 5,
      icon: "bi bi-funnel-fill",
      style: "icon-gray",
    },
  ];

  return (
    <div className="row g-3 mb-4">
      {stats.map((s) => (
        <div className="col-12 col-sm-6 col-xl-3" key={s.label}>
          <div className="stat-card">
            <div>
              <div className="label">{s.label}</div>
              <div className="value">{s.value}</div>
            </div>
            <div className={`stat-icon ${s.style}`}>
              <i className={s.icon}></i>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}