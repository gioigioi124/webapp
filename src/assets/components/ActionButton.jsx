export default function ActionButton({
  handleReset,
  handleConfirm,
  isEditing,
}) {
  return (
    <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-end gap-3">
      <button
        onClick={handleReset}
        className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-100 transition-all"
      >
        🔄 {isEditing ? "Hủy chỉnh sửa" : "Reset"}
      </button>
      <button
        onClick={handleConfirm}
        className="px-6 py-2.5 bg-linear-to-r from-blue-500 to-blue-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-blue-700 shadow-md hover:shadow-lg transition-all"
      >
        {isEditing ? "💾 Cập nhật đơn hàng" : "✓ Xác nhận đơn hàng"}
      </button>
    </div>
  );
}
