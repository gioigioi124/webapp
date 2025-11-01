import React, { useState } from "react";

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
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="bg-linear-to-r from-blue-50 to-slate-50 px-6 py-4 border-b border-slate-200">
        <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-blue-500">📋</span>
          Danh sách đơn hàng
        </h2>
      </div>

      <div className="p-6">
        {orders.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <div className="text-6xl mb-4">📦</div>
            <p className="text-lg font-medium">Chưa có đơn hàng nào</p>
            <p className="text-sm mt-2">Tạo đơn hàng đầu tiên của bạn!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b-2 border-slate-200">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider w-16">
                    ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Address
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    City
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    District
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Time Order
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Note
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((order, index) => (
                  <React.Fragment key={order.id}>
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
                    {expandedOrderId === order.id && (
                      <tr>
                        <td colSpan="7" className="px-4 py-4 bg-slate-50">
                          <div className="space-y-4">
                            {/* Products Table */}
                            <div>
                              <h3 className="text-sm font-semibold text-slate-700 mb-2">
                                Chi tiết sản phẩm:
                              </h3>
                              <div className="overflow-x-auto">
                                <table className="w-full border border-slate-200">
                                  <thead>
                                    <tr className="bg-slate-100">
                                      <th className="px-3 py-2 text-left text-xs font-medium text-slate-600 border-r border-slate-200">
                                        STT
                                      </th>
                                      <th className="px-3 py-2 text-left text-xs font-medium text-slate-600 border-r border-slate-200">
                                        Sản phẩm
                                      </th>
                                      <th className="px-3 py-2 text-left text-xs font-medium text-slate-600 border-r border-slate-200">
                                        Size
                                      </th>
                                      <th className="px-3 py-2 text-left text-xs font-medium text-slate-600 border-r border-slate-200">
                                        Đơn vị
                                      </th>
                                      <th className="px-3 py-2 text-left text-xs font-medium text-slate-600 border-r border-slate-200">
                                        Kho
                                      </th>
                                      <th className="px-3 py-2 text-left text-xs font-medium text-slate-600 border-r border-slate-200">
                                        Số lượng
                                      </th>
                                      <th className="px-3 py-2 text-left text-xs font-medium text-slate-600">
                                        Ghi chú
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {order.products.map((product, idx) => (
                                      <tr
                                        key={idx}
                                        className="border-t border-slate-200"
                                      >
                                        <td className="px-3 py-2 text-sm text-slate-600 border-r border-slate-200">
                                          {idx + 1}
                                        </td>
                                        <td className="px-3 py-2 text-sm text-slate-800 border-r border-slate-200">
                                          {product.product}
                                        </td>
                                        <td className="px-3 py-2 text-sm text-slate-600 border-r border-slate-200">
                                          {product.size || "-"}
                                        </td>
                                        <td className="px-3 py-2 text-sm text-slate-600 border-r border-slate-200">
                                          {product.unit || "-"}
                                        </td>
                                        <td className="px-3 py-2 text-sm border-r border-slate-200">
                                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                                            {product.warehouse}
                                          </span>
                                        </td>
                                        <td className="px-3 py-2 text-sm text-slate-800 font-medium border-r border-slate-200">
                                          {product.quantity}
                                        </td>
                                        <td className="px-3 py-2 text-sm text-slate-600">
                                          {product.note || "-"}
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>

                            {/* Warehouse Summary */}
                            <div>
                              <h3 className="text-sm font-semibold text-slate-700 mb-2">
                                Phân kho:
                              </h3>
                              <div className="flex gap-2 flex-wrap">
                                {Object.entries(
                                  order.products.reduce((acc, p) => {
                                    acc[p.warehouse] =
                                      (acc[p.warehouse] || 0) + 1;
                                    return acc;
                                  }, {})
                                ).map(([warehouse, count]) => (
                                  <span
                                    key={warehouse}
                                    className="px-3 py-1 bg-blue-500 text-white rounded-full text-xs font-medium"
                                  >
                                    {warehouse}: {count} sản phẩm
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2 pt-2">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEdit(order);
                                }}
                                className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-all flex items-center gap-2"
                              >
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                  />
                                </svg>
                                Sửa đơn hàng
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDelete(order.id);
                                }}
                                className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-all flex items-center gap-2"
                              >
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                  />
                                </svg>
                                Xóa đơn hàng
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
