import { Routes, Route } from "react-router-dom";
import OrdersHome from "./components/ordersHome";
import OrderForm from "./OrderForm";
import ViewOrder from "./ViewOrder";

export default function Orders() {
  return (
    <Routes>
      <Route path="/" element={<OrdersHome />} />
      <Route path="/:orderid" element={<ViewOrder />} />
      <Route path="/create" element={<OrderForm mode="create" />} />
      <Route path="/:orderid/edit" element={<OrderForm mode="edit" />} />
    </Routes>
  );
}
