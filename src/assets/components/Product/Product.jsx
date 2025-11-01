import ProductTitle from './ProductTitle';
import TableHead from './TableHead';
import TableBody from './TableBody';

export default function Product({ products, handleProductChange, deleteRow, addRow }) {
  return (
    <div>
      <ProductTitle />
      <div className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <TableHead />
            <TableBody 
              products={products}
              handleProductChange={handleProductChange}
              deleteRow={deleteRow}
            />
          </table>
        </div>

        <button
          onClick={addRow}
          className="mt-4 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-all flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Thêm sản phẩm
        </button>
      </div>
    </div>
  );
}