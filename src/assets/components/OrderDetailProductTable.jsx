import React from "react";
export default function OrderDetailProductTable({ products }) {
  return (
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
            {products.map((product, idx) => (
              <tr key={idx} className="border-t border-slate-200">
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
  );
}
