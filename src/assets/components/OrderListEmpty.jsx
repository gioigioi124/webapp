import React from "react";
export default function OrderListEmpty() {
  return (
    <div className="text-center py-12 text-slate-500">
      <div className="text-6xl mb-4">📦</div>
      <p className="text-lg font-medium">Chưa có đơn hàng nào</p>
      <p className="text-sm mt-2">Tạo đơn hàng đầu tiên của bạn!</p>
    </div>
  );
}
