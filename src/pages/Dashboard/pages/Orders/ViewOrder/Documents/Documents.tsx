import RateCon from "./Ratecon";
import { SectionCard } from "../../../../components/UIElements";
import ShipperAgreement from "./Shipper";

import BOL from "./BOL";
import Invoice from "./Invoice";

export default function Documents() {
  return (
    <>
      <SectionCard title="Documents">
        <div className="d-flex flex-column gap-2">
          <RateCon />
          <ShipperAgreement />
          <BOL />
          <Invoice />
        </div>
      </SectionCard>
    </>
  );
}
