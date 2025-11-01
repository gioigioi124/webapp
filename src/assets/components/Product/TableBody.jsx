export default function TableBody({
  products,
  handleProductChange,
  deleteRow,
}) {
  return (
    <tbody className="divide-y divide-slate-100">
      {products.map((product, index) => (
        <tr key={product.id} className="hover:bg-slate-50 transition-colors">
          <td className="px-4 py-3 text-sm text-slate-600 font-medium">
            {index + 1}
          </td>
          <td className="px-4 py-3">
            <input
              type="text"
              value={product.product}
              onChange={(e) =>
                handleProductChange(product.id, "product", e.target.value)
              }
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              placeholder="Tên sản phẩm"
            />
          </td>
          <td className="px-4 py-3">
            <input
              type="text"
              value={product.size}
              onChange={(e) =>
                handleProductChange(product.id, "size", e.target.value)
              }
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              placeholder="M, L, XL..."
            />
          </td>
          <td className="px-4 py-3">
            <input
              type="text"
              value={product.unit}
              onChange={(e) =>
                handleProductChange(product.id, "unit", e.target.value)
              }
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              placeholder="Cái, Hộp..."
            />
          </td>
          <td className="px-4 py-3">
            <select
              value={product.warehouse}
              onChange={(e) =>
                handleProductChange(product.id, "warehouse", e.target.value)
              }
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white"
            >
              <option value="">Chọn kho</option>
              <option value="K01">K01</option>
              <option value="K02">K02</option>
              <option value="K03">K03</option>
              <option value="K04">K04</option>
            </select>
          </td>
          <td className="px-4 py-3">
            <input
              type="number"
              value={product.quantity}
              onChange={(e) =>
                handleProductChange(product.id, "quantity", e.target.value)
              }
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              placeholder="0"
              min="0"
            />
          </td>
          <td className="px-4 py-3">
            <input
              type="text"
              value={product.note}
              onChange={(e) =>
                handleProductChange(product.id, "note", e.target.value)
              }
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              placeholder="Ghi chú"
            />
          </td>
          <td className="px-4 py-3 text-center">
            <button
              onClick={() => deleteRow(product.id)}
              disabled={products.length === 1}
              className="text-red-500 hover:text-red-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors p-1"
              title="Xóa dòng"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  );
}
