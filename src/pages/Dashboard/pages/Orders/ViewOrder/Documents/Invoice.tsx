import GenerateDocumentButton from "./GenerateDoc";
import { useParams } from "react-router-dom";
import { useOrderById } from "../../../../Context";
export default function Invoice() {
  const { orderid } = useParams();
  const { order } = useOrderById(orderid!);
  if (!order) return null;
  if (!order.invoice_file_path && order.status !== "shipper_signed")
    return null;

  return (
    <GenerateDocumentButton
      orderId={order.id}
      filePath={order.invoice_file_path}
      action="generate_invoice"
      label="Invoice"
      filePrefix="INV"
    />
  );
}
