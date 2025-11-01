export default function ButtonHeader({ isActive, onClick, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-medium transition-all ${
        isActive
          ? "bg-blue-500 text-white shadow-md"
          : "text-slate-600 hover:bg-slate-100"
      }`}
    >
      {icon} {label}
    </button>
  );
}
//? Button Header truyền vào 4 props
//? isActive sẽ kiểm tra True False,
