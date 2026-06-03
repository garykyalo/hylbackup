import { SectionCard, PrimaryButton } from "../../../../components/UIElements";

export default function AddShipperSpecialTerms({
  onClose,
  shipperSpecialTerms,
  setShipperSpecialTerms,
  onSend,
}: {
  onClose: () => void;
  shipperSpecialTerms: string;
  setShipperSpecialTerms: (val: string) => void;
  onSend: () => void;
}) {
  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
      onClick={onClose}
    >
      <div
        className="bg-white p-4"
        style={{
          width: "520px",
          borderRadius: "16px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <SectionCard title="Shipper Special terms">
          <div className="mb-4">
            <label className="form-label" style={{ fontSize: "12px" }}>
              Special Terms{" "}
            </label>
            <textarea
              className="form-control form-control-sm"
              rows={3}
              placeholder=""
              value={shipperSpecialTerms}
              onChange={(e) => setShipperSpecialTerms(e.target.value)}
              style={{ fontSize: "13px", resize: "vertical" }}
            />
          </div>
          <div className="d-flex gap-2 justify-content-end">
            <PrimaryButton
              label="Send Shipper Agreeement"
              icon="bi-check-lg"
              onClick={() => {
                onSend();
                onClose();
              }}
            />
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
