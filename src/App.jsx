import React, { useState } from "react";

import Header from "./assets/components/Header/Header.jsx";
import CustomerInfo from "./assets/components/Customer/CustomerInfo.jsx";
import Product from "./assets/components/Product/Product.jsx";
import ActionButton from "./assets/components/ActionButton.jsx";

import OrderList from "./assets/components/OrderList.jsx";

export default function App() {
  const [customerInfo, setCustomerInfo] = useState({
    customer: "",
    address: "",
    city: "",
    district: "",
    moreInfo: "",
    note: "",
  });

  const [products, setProducts] = useState([
    {
      id: 1,
      product: "",
      size: "",
      unit: "",
      warehouse: "",
      quantity: "",
      note: "",
    },
  ]);

  const [orders, setOrders] = useState([]);
  const [editingOrderId, setEditingOrderId] = useState(null);
  const [activeMenu, setActiveMenu] = useState("make-order");

  const handleCustomerChange = (field, value) => {
    setCustomerInfo((prev) => ({ ...prev, [field]: value }));
  };

  const handleProductChange = (id, field, value) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  const addRow = () => {
    const newId = Math.max(...products.map((p) => p.id), 0) + 1;
    setProducts((prev) => [
      ...prev,
      {
        id: newId,
        product: "",
        size: "",
        unit: "",
        warehouse: "",
        quantity: "",
        note: "",
      },
    ]);
  };

  const deleteRow = (id) => {
    if (products.length > 1) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleConfirm = () => {
    if (!customerInfo.customer || !customerInfo.address) {
      alert("Vui lòng điền đầy đủ thông tin khách hàng!");
      return;
    }

    const invalidProducts = products.filter(
      (p) => !p.product || !p.warehouse || !p.quantity
    );

    if (invalidProducts.length > 0) {
      alert("Vui lòng điền đầy đủ: Sản phẩm, Kho, Số lượng!");
      return;
    }

    const ordersByWarehouse = products.reduce((acc, product) => {
      const warehouse = product.warehouse;
      if (!acc[warehouse]) {
        acc[warehouse] = [];
      }
      acc[warehouse].push(product);
      return acc;
    }, {});

    // Tạo hoặc cập nhật đơn hàng
    if (editingOrderId) {
      // Cập nhật đơn hàng đã có
      setOrders((prev) =>
        prev.map((order) =>
          order.id === editingOrderId
            ? {
                ...order,
                customerInfo,
                products,
                updatedAt: new Date().toISOString(),
              }
            : order
        )
      );
      alert("✅ Đơn hàng đã được cập nhật thành công!");
      setEditingOrderId(null);
    } else {
      // Tạo đơn hàng mới
      const newOrder = {
        id: orders.length > 0 ? Math.max(...orders.map((o) => o.id)) + 1 : 1,
        customerInfo: { ...customerInfo },
        products: [...products],
        createdAt: new Date().toISOString(),
      };
      setOrders((prev) => [...prev, newOrder]);
      alert(
        `✅ Đơn hàng đã được tạo thành công!\n\nPhân kho:\n${Object.keys(
          ordersByWarehouse
        )
          .map((k) => `${k}: ${ordersByWarehouse[k].length} sản phẩm`)
          .join("\n")}`
      );
    }

    // Reset form
    handleReset();
  };

  const handleReset = () => {
    setCustomerInfo({
      customer: "",
      address: "",
      city: "",
      district: "",
      moreInfo: "",
      note: "",
    });
    setProducts([
      {
        id: 1,
        product: "",
        size: "",
        unit: "",
        warehouse: "",
        quantity: "",
        note: "",
      },
    ]);
    setEditingOrderId(null);
  };

  const editOrder = (order) => {
    setCustomerInfo(order.customerInfo);
    setProducts(order.products);
    setEditingOrderId(order.id);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100">
      <Header activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeMenu === "make-order" ? (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            {editingOrderId && (
              <div className="bg-amber-50 border-b border-amber-200 px-6 py-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-amber-800 font-medium">
                    ✏️ Đang chỉnh sửa đơn hàng #{editingOrderId}
                  </p>
                  <button
                    onClick={handleReset}
                    className="text-sm text-amber-700 hover:text-amber-900 underline"
                  >
                    Hủy chỉnh sửa
                  </button>
                </div>
              </div>
            )}

            <CustomerInfo
              customerInfo={customerInfo}
              handleCustomerChange={handleCustomerChange}
            />

            <Product
              products={products}
              handleProductChange={handleProductChange}
              deleteRow={deleteRow}
              addRow={addRow}
            />

            <ActionButton
              handleReset={handleReset}
              handleConfirm={handleConfirm}
              isEditing={!!editingOrderId}
            />
          </div>
        ) : (
          <OrderList
            orders={orders}
            setOrders={setOrders}
            setActiveMenu={setActiveMenu}
            editOrder={editOrder}
          />
        )}
      </main>
    </div>
  );
}
