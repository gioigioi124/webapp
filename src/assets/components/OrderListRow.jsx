import React from "react";
import OrderListRowDetails from "./OrderListRowDetails.jsx";

export default function OrderListRow({
  order,
  index,
  isExpanded,
  toggleExpand,
  handleEdit,
  handleDelete,
}) {
  const formatDate = (date) => {
    return new Date(date).toLocaleString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <React.Fragment>
      {/* Main Row */}
      <tr
        onClick={() => toggleExpand(order.id)}
        className={`cursor-pointer transition-colors ${
          index % 2 === 0 ? "bg-teal-50" : "bg-white"
        } hover:bg-blue-50`}
      >
        <td className="px-4 py-3 text-sm font-medium text-slate-600">
          #{order.id}
        </td>
        <td className="px-4 py-3 text-sm text-slate-800">
          {order.customerInfo.customer}
        </td>
        <td className="px-4 py-3 text-sm text-slate-600">
          {order.customerInfo.address}
        </td>
        <td className="px-4 py-3 text-sm text-slate-600">
          {order.customerInfo.city || "-"}
        </td>
        <td className="px-4 py-3 text-sm text-slate-600">
          {order.customerInfo.district || "-"}
        </td>
        <td className="px-4 py-3 text-sm text-slate-600">
          {formatDate(order.createdAt)}
        </td>
        <td className="px-4 py-3 text-sm text-slate-600">
          {order.customerInfo.note || "-"}
        </td>
      </tr>

      {/* Expanded Details */}
      {isExpanded && (
        <OrderListRowDetails
          order={order}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      )}
    </React.Fragment>
  );
}
