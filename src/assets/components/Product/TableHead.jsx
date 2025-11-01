export default function TableHead() {
  return (
    <thead>
      <tr className="bg-slate-50 border-b-2 border-slate-200">
        <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider w-12">
          STT
        </th>
        <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
          Sản phẩm <span className="text-red-500">*</span>
        </th>
        <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
          Size
        </th>
        <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
          Đơn vị
        </th>
        <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
          Kho <span className="text-red-500">*</span>
        </th>
        <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
          Số lượng <span className="text-red-500">*</span>
        </th>
        <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
          Ghi chú
        </th>
        <th className="px-4 py-3 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider w-12"></th>
      </tr>
    </thead>
  );
}
