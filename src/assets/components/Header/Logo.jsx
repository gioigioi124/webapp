export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-xl">📦</span>
      </div>
      <div>
        <h1 className="text-xl font-bold text-slate-800">Order Management</h1>
        <p className="text-xl text-slate-500">Hệ thống quản lý đơn hàng</p>
      </div>
    </div>
  );
}
