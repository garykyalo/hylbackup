import { useState } from "react";
import { SectionCard, FormRow } from "../../../components/UIElements";
import { useShippersContext } from "../../../Context/Clients";

import { useAuth } from "../../../../Auth/AuthContext";
import AddClient from "../../Clients/components/AddClient";

export default function CustomerInfo({
  selectedCustomer,
  setSelectedCustomer,
  onChange,
}: {
  selectedCustomer: any;
  setSelectedCustomer: (customer: any) => void;
  onChange?: (customer: any) => void;
}) {
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const { data: Shippers = [] } = useShippersContext();

  const { session } = useAuth();

  const myShippers = Shippers.filter((s) => s.agent === session!.user.id);

  const filtered = search
    ? (myShippers as any[]).filter((c) =>
        c.name?.toLowerCase().includes(search.toLowerCase()),
      )
    : (myShippers as any[]);

  const handleSelect = (customer: any) => {
    setSelectedCustomer(customer);
    onChange?.(customer);
    setSearch("");
    setShowDropdown(false);
  };

  const handleClear = () => {
    setSelectedCustomer(null);
    onChange?.({ id: null, name: "", email: "", phone: "" });
  };

  return (
    <>
      <SectionCard title="Customer Info">
        <FormRow label="Search Customer *">
          <div className="position-relative">
            <input
              className="form-control"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            />
            {(showDropdown || search) && (
              <div
                className="border rounded shadow-sm position-absolute w-100 bg-white"
                style={{ zIndex: 10, top: "100%", fontSize: "13px" }}
              >
                <div
                  className="px-3 py-2 border-bottom bg-light fw-medium text-primary"
                  style={{ cursor: "pointer" }}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setShowModal(true);
                    setShowDropdown(false);
                  }}
                >
                  + Add new customer
                </div>
                {filtered.length > 0 ? (
                  filtered.map((c) => (
                    <div
                      key={c.id}
                      className="px-3 py-2"
                      style={{ cursor: "pointer" }}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSelect(c);
                      }}
                    >
                      <div className="fw-medium">{c.name}</div>
                      <div className="text-muted" style={{ fontSize: "12px" }}>
                        {c.email}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-3 py-2 text-muted fst-italic">
                    No customers found
                  </div>
                )}
              </div>
            )}
          </div>
        </FormRow>

        {selectedCustomer && (
          <div className="mt-3 p-3 rounded border bg-light d-flex justify-content-between align-items-start">
            <div>
              <div className="fw-medium">{selectedCustomer.name}</div>
              <div className="text-muted small">{selectedCustomer.email}</div>
              <div className="text-muted small">{selectedCustomer.phone}</div>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={handleClear}
            >
              <i className="bi bi-x" />
            </button>
          </div>
        )}
      </SectionCard>

      {showModal && (
        <div className="overlay">
          <div
            className="modal-box bg-white p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <AddClient
              mode="add"
              onClose={() => setShowModal(false)}
              onCustomerAdded={(customer) => {
                handleSelect(customer);
                setShowModal(false);
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
