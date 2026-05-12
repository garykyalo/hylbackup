import GenerateDocumentButton from "./GenerateDoc";
import { useParams } from "react-router-dom";
import { useOrderById } from "../../../../../../Helpers/Orders";
export default function BOL() {
  const { orderid } = useParams();
  const { order } = useOrderById(orderid!);
  if (!order) return null;
  //if (!order.bol_file_path && order.status !== "shipper_signed") return null;

  return (
    <>
      <GenerateDocumentButton
        orderId={order.id}
        filePath={order.bol_file_path}
        action="generate_bol"
        label="Bill of Landing"
        filePrefix="BOL"
        send_action="send_bol"
      />
      <hr />
    </>
  );
}
