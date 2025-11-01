import React from "react";
import OrderListTableHead from "./OrderListTableHead.jsx";
import OrderListRow from "./OrderListRow.jsx";

export default function OrderListTable({
  orders,
  expandedOrderId,
  toggleExpand,
  handleEdit,
  handleDelete,
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <OrderListTableHead />
        <tbody className="divide-y divide-slate-100">
          {orders.map((order, index) => (
            <OrderListRow
              key={order.id}
              order={order}
              index={index}
              isExpanded={expandedOrderId === order.id}
              toggleExpand={toggleExpand}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
