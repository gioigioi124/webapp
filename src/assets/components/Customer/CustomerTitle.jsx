import React from "react";

export default function CustomerTitle() {
  return (
    <div className="bg-linear-to-r from-blue-50 to-slate-50 px-6 py-4 border-b border-slate-200">
      <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
        <span className="text-blue-500">👤</span>
        Thông tin khách hàng
      </h2>
    </div>
  );
}
