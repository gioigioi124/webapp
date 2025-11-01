import React from "react";
export default function OrderDetailWarehouseSummary({ products }) {
  const warehouseSummary = products.reduce((acc, p) => {
    acc[p.warehouse] = (acc[p.warehouse] || 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-700 mb-2">Phân kho:</h3>
      <div className="flex gap-2 flex-wrap">
        {Object.entries(warehouseSummary).map(([warehouse, count]) => (
          <span
            key={warehouse}
            className="px-3 py-1 bg-blue-500 text-white rounded-full text-xs font-medium"
          >
            {warehouse}: {count} sản phẩm
          </span>
        ))}
      </div>
    </div>
  );
}
