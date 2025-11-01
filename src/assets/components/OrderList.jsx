import React, { useState } from "react";
import OrderListTitle from "./OrderListTitle.jsx";
import OrderListTable from "./OrderListTable.jsx";
import OrderListEmpty from "./OrderListEmpty.jsx";

export default function OrderList({
  orders,
  setOrders,
  setActiveMenu,
  editOrder,
}) {
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const toggleExpand = (orderId) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  const handleDelete = (orderId) => {
    if (confirm("Bạn có chắc muốn xóa đơn hàng này?")) {
      setOrders((prev) => prev.filter((order) => order.id !== orderId));
      setExpandedOrderId(null);
    }
  };

  const handleEdit = (order) => {
    editOrder(order);
    setActiveMenu("make-order");
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <OrderListTitle />

      <div className="p-6">
        {orders.length === 0 ? (
          <OrderListEmpty />
        ) : (
          <OrderListTable
            orders={orders}
            expandedOrderId={expandedOrderId}
            toggleExpand={toggleExpand}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}
