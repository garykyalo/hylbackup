import GenerateDocumentButton from "./GenerateDoc";
import { useParams } from "react-router-dom";
import { useOrderById } from "../../../../../../Helpers/Orders";
export default function Invoice() {
  const { orderid } = useParams();
  const { order } = useOrderById(orderid!);
  if (!order) return null;

  console.log("order at invoice", order);
  return (
    <GenerateDocumentButton
      orderId={order.id}
      filePath={order?.invoice?.file_path}
      fileName={order?.invoice?.file_name}
      action="generate_invoice"
      send_action="send_invoice"
      label="Invoice"
    />
  );
}
