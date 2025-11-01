import Logo from "./Logo";
import ButtonHeader from "./ButtonHeader";

export default function Header({ activeMenu, setActiveMenu }) {
  return (
    <header className="bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Logo />
        <div className="flex gap-2">
          <ButtonHeader
            isActive={activeMenu === "make-order"}
            onClick={() => setActiveMenu("make-order")}
            icon="📝"
            label="Tạo đơn hàng"
          />
          <ButtonHeader
            isActive={activeMenu === "order-list"}
            onClick={() => setActiveMenu("order-list")}
            icon="📋"
            label="Danh sách đơn"
          />
        </div>
      </div>
    </header>
  );
}
//? Khi mới tạo, activeMenu="make-order" (trên App) nên isActive = True, tạo màu nền cho nút
//? khi được click, props thứ 2 onClick của ButtonHeader sẽ được chạy, props được gán là onClick={onClick}
//? nên nó trả về đúng cú pháp onclick để chạy hàm cho ButtonHeader là setActiveMenu
//? hàm này sẽ chạy props thứ 2
