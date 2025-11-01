import React from "react";
export default function OrderListTableHead() {
  return (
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
  );
}
