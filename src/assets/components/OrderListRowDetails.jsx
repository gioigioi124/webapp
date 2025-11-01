import React from "react";
import OrderDetailProductTable from "./OrderDetailProductTable.jsx";
import OrderDetailWarehouseSummary from "./OrderDetailWarehouseSummary.jsx";
import OrderDetailActions from "./OrderDetailActions.jsx";

export default function OrderListRowDetails({
  order,
  handleEdit,
  handleDelete,
}) {
  return (
    <tr>
      <td colSpan="7" className="px-4 py-4 bg-slate-50">
        <div className="space-y-4">
          {/* Products Table */}
          <OrderDetailProductTable products={order.products} />

          {/* Warehouse Summary */}
          <OrderDetailWarehouseSummary products={order.products} />

          {/* Action Buttons */}
          <OrderDetailActions
            order={order}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />
        </div>
      </td>
    </tr>
  );
}
