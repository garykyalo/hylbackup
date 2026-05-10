import GenerateDocumentButton from "./GenerateDoc";
import { useParams } from "react-router-dom";
import { useOrderById } from "../../../../../../Helpers/Orders";
export default function Invoice() {
  const { orderid } = useParams();
  const { order } = useOrderById(orderid!);
  if (!order) return null;

  return (
    <GenerateDocumentButton
      orderId={order.id}
      filePath={order.invoice_file_path}
      action="generate_invoice"
      send_action="send_invoice"
      label="Invoice"
      filePrefix="INV"
    />
  );
}
