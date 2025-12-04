"use client";

import { useState } from "react";

export default function CustomersPage() {
  const [customers, setCustomers] = useState([
    { id: 1, name: "Ali Traders", phone: "03001234567", city: "Lahore", type: "Dealer", balance: 12000 },
    { id: 2, name: "Faisal Mobiles", phone: "03119998877", city: "Karachi", type: "Regular", balance: -3500 },
    { id: 3, name: "Hamza Repairing", phone: "03005556677", city: "Multan", type: "Walk-in", balance: 0 },
  ]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    type: "Regular",
    balance: "",
  });

  const [editing, setEditing] = useState(null);

  // -----------------------
  // Add Customer
  // -----------------------
  const handleAdd = () => {
    if (!form.name || !form.phone) return;

    setCustomers([
      ...customers,
      {
        id: Date.now(),
        ...form,
        balance: Number(form.balance || 0),
      },
    ]);

    setForm({ name: "", phone: "", city: "", type: "Regular", balance: "" });
  };

  // -----------------------
  // Delete Customer
  // -----------------------
  const handleDelete = (id) => {
    setCustomers(customers.filter((c) => c.id !== id));
  };

  // -----------------------
  // Start Edit
  // -----------------------
  const handleEditStart = (c) => {
    setEditing(c.id);
    setForm({
      name: c.name,
      phone: c.phone,
      city: c.city,
      type: c.type,
      balance: c.balance,
    });
  };

  // -----------------------
  // Save Edit
  // -----------------------
  const handleEditSave = () => {
    setCustomers(
      customers.map((c) =>
        c.id === editing
          ? {
              ...c,
              ...form,
              balance: Number(form.balance),
            }
          : c
      )
    );

    setEditing(null);
    setForm({ name: "", phone: "", city: "", type: "Regular", balance: "" });
  };

  return (
    <div className="min-h-screen bg-[#001219] p-6 text-[#fdf0d5]">
      <h1 className="text-3xl font-bold mb-6">Customers</h1>

      {/* Add / Edit Form */}
      <div className="bg-gradient-to-br from-[#003049]/80 to-[#003049]/60 hover:from-[#003049] hover:to-[#004b72] duration-300 p-6 rounded-2xl shadow-lg max-w-xl mb-10">
        <h2 className="text-xl font-semibold mb-4 text-white">
          {editing ? "Edit Customer" : "Add New Customer"}
        </h2>

        <div className="grid grid-cols-1 gap-4">
          <input
            className="px-4 py-2 rounded-xl bg-[#001219]/50 text-white border border-white/20"
            placeholder="Customer Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="px-4 py-2 rounded-xl bg-[#001219]/50 text-white border border-white/20"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <input
            className="px-4 py-2 rounded-xl bg-[#001219]/50 text-white border border-white/20"
            placeholder="City (optional)"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
          />

          <select
            className="px-4 py-2 rounded-xl bg-[#001219]/50 text-white border border-white/20"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option>Regular</option>
            <option>Dealer</option>
            <option>Walk-in</option>
          </select>

          <input
            type="number"
            className="px-4 py-2 rounded-xl bg-[#001219]/50 text-white border border-white/20"
            placeholder="Previous Balance (optional)"
            value={form.balance}
            onChange={(e) => setForm({ ...form, balance: e.target.value })}
          />

          {/* Buttons */}
          {editing ? (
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
              Add Customer
            </button>
          )}
        </div>
      </div>

      {/* Customers List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {customers.map((c) => (
          <div
            key={c.id}
            className="bg-gradient-to-br from-[#001f33]/80 to-[#003049]/40 p-5 rounded-2xl shadow-lg"
          >
            <h3 className="text-xl font-semibold mb-1">{c.name}</h3>

            <p className="text-sm text-[#d6d6d6]">
              Phone: <span className="text-[#fdf0d5]">{c.phone}</span>
            </p>

            <p className="text-sm text-[#d6d6d6]">
              City: <span className="text-[#fdf0d5]">{c.city || "—"}</span>
            </p>

            <p className="text-sm text-[#d6d6d6]">
              Type: <span className="text-[#fdf0d5]">{c.type}</span>
            </p>

            <p className="text-sm text-[#d6d6d6] mb-4">
              Balance:{" "}
              <span
                className={`font-bold ${
                  c.balance > 0 ? "text-green-400" : c.balance < 0 ? "text-red-400" : "text-[#fdf0d5]"
                }`}
              >
                Rs {c.balance}
              </span>
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => handleEditStart(c)}
                className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded-lg"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(c.id)}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg"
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
