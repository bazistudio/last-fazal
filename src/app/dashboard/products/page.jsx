"use client";

import { useState } from "react";

export default function ProductsPage() {
  const [products, setProducts] = useState([
    { id: 1, name: "iPhone 14 Display", price: 45000, stock: 12 },
    { id: 2, name: "Samsung A32 Battery", price: 2500, stock: 33 },
    { id: 3, name: "Vivo Charging Flex", price: 900, stock: 45 },
  ]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
  });

  const [editingProduct, setEditingProduct] = useState(null);

  // -----------------------
  // Add New Product
  // -----------------------
  const handleAdd = () => {
    if (!form.name || !form.price || !form.stock) return;

    setProducts([
      ...products,
      {
        id: Date.now(),
        name: form.name,
        price: Number(form.price),
        stock: Number(form.stock),
      },
    ]);

    setForm({ name: "", price: "", stock: "" });
  };

  // -----------------------
  // Delete Product
  // -----------------------
  const handleDelete = (id) => {
    setProducts(products.filter((item) => item.id !== id));
  };

  // -----------------------
  // Start Edit
  // -----------------------
  const handleEditStart = (product) => {
    setEditingProduct(product.id);
    setForm({
      name: product.name,
      price: product.price,
      stock: product.stock,
    });
  };

  // -----------------------
  // Save Edit
  // -----------------------
  const handleEditSave = () => {
    setProducts(
      products.map((p) =>
        p.id === editingProduct
          ? {
              ...p,
              name: form.name,
              price: Number(form.price),
              stock: Number(form.stock),
            }
          : p
      )
    );

    setEditingProduct(null);
    setForm({ name: "", price: "", stock: "" });
  };

  return (
    <div className="min-h-screen bg-[#001219] p-6 text-[#fdf0d5]">
      <h1 className="text-3xl font-bold mb-6">Products Management</h1>

      {/* Add / Edit Form */}
<div className="
  bg-gradient-to-br from-[#003049]/80 to-[#003049]/60 
  hover:from-[#003049] hover:to-[#004b72] 
  duration-300 p-6 rounded-2xl shadow-lg max-w-xl mb-10
">
  <h2 className="text-xl font-semibold mb-4 text-white">
    {editingProduct ? "Edit Product" : "Add New Product"}
  </h2>

  <div className="grid grid-cols-1 gap-4">
    <input
      type="text"
      placeholder="Product Name"
      className="px-4 py-2 rounded-xl text-white placeholder-gray-300 bg-[#001219]/50 border border-white/20 focus:border-white"
      value={form.name}
      onChange={(e) => setForm({ ...form, name: e.target.value })}
    />

    <input
      type="number"
      placeholder="Price"
      className="px-4 py-2 rounded-xl text-white placeholder-gray-300 bg-[#001219]/50 border border-white/20 focus:border-white"
      value={form.price}
      onChange={(e) => setForm({ ...form, price: e.target.value })}
    />

    <input
      type="number"
      placeholder="Stock"
      className="px-4 py-2 rounded-xl text-white placeholder-gray-300 bg-[#001219]/50 border border-white/20 focus:border-white"
      value={form.stock}
      onChange={(e) => setForm({ ...form, stock: e.target.value })}
    />

    {editingProduct ? (
      <button
        onClick={handleEditSave}
        className="bg-blue-700 hover:bg-red-700 duration-300 text-white py-2 rounded-xl"
      >
        Save Changes
      </button>
    ) : (
      <button
        onClick={handleAdd}
        className="bg-green-700 hover:bg-green-900 duration-300 text-white py-2 rounded-xl"
      >
        Add Product
      </button>
    )}
  </div>
</div>


      {/* Products List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-gradient-to-br from-[#001f33]/80 to-[#003049]/40 p-5 rounded-2xl shadow-lg"
          >
            <h3 className="text-xl font-semibold mb-2">{p.name}</h3>

            <p className="text-sm text-[#d6d6d6] mb-1">
              Price: <span className="text-[#fdf0d5] font-bold">Rs {p.price}</span>
            </p>

            <p className="text-sm text-[#d6d6d6] mb-4">
              Stock: <span className="text-[#fdf0d5] font-bold">{p.stock}</span>
            </p>

            <div className="flex items-center gap-3 mt-2">
              <button
                onClick={() => handleEditStart(p)}
                className="bg-yellow-600 hover:bg-yellow-700 duration-200 text-white px-3 py-1 rounded-lg"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(p.id)}
                className="bg-red-600 hover:bg-red-700 duration-200 text-white px-3 py-1 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
