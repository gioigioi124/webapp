
import CustomerTitle from './CustomerTitle';

export default function CustomerInfo({ customerInfo, handleCustomerChange }) {
  return (
    <div>
      <CustomerTitle />
      <div className="p-6">
        <div className="grid grid-cols-2 gap-6">
          {/* Cột trái */}
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Tên khách hàng <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={customerInfo.customer}
                onChange={(e) => handleCustomerChange('customer', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                placeholder="Nhập tên khách hàng"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Địa chỉ <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={customerInfo.address}
                onChange={(e) => handleCustomerChange('address', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                placeholder="Nhập địa chỉ"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Thành phố
              </label>
              <input
                type="text"
                value={customerInfo.city}
                onChange={(e) => handleCustomerChange('city', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                placeholder="Thành phố"
              />
            </div>
          </div>

          {/* Cột phải */}
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Quận/Huyện
              </label>
              <input
                type="text"
                value={customerInfo.district}
                onChange={(e) => handleCustomerChange('district', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                placeholder="Quận/Huyện"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Thông tin thêm
              </label>
              <input
                type="text"
                value={customerInfo.moreInfo}
                onChange={(e) => handleCustomerChange('moreInfo', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                placeholder="Phường/Xã, số nhà..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Ghi chú đơn hàng
              </label>
              <textarea
                value={customerInfo.note}
                onChange={(e) => handleCustomerChange('note', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none text-sm"
                placeholder="Nhập ghi chú..."
                rows="2"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}