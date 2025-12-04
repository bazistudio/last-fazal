"use client";

import { useState } from "react";

export default function ReportsPage() {
  const [filter, setFilter] = useState("daily");

  return (
    <div className="min-h-screen bg-[#001219] p-6 text-[#fdf0d5]">
      <h1 className="text-3xl font-bold mb-6">Reports & Analytics</h1>

      {/* -------------------- FILTER BUTTONS -------------------- */}
      <div className="flex gap-4 mb-8">
        {["daily", "weekly", "monthly", "yearly"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-xl font-semibold duration-300 capitalize ${
              filter === type
                ? "bg-blue-700 text-white shadow-lg scale-105"
                : "bg-[#003049] text-[#fdf0d5] hover:bg-[#004065]"
            }`}
          >
            {type} Report
          </button>
        ))}
      </div>

      {/* -------------------- REPORT CARDS -------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        {/* Total Sales */}
        <div className="
          bg-gradient-to-br from-[#002233]/80 to-[#003049]/50 
          p-6 rounded-2xl shadow-xl
          hover:shadow-2xl hover:scale-[1.02] duration-300
        ">
          <h3 className="text-xl font-semibold mb-2">Total Sales</h3>
          <p className="text-4xl font-bold text-blue-400">Rs 245,000</p>
          <p className="text-sm opacity-80 mt-2">Compared to last period +12%</p>
        </div>

        {/* Returned Items */}
        <div className="
          bg-gradient-to-br from-[#220000]/80 to-[#440000]/50 
          p-6 rounded-2xl shadow-xl
          hover:shadow-2xl hover:scale-[1.02] duration-300
        ">
          <h3 className="text-xl font-semibold mb-2">Returned Items</h3>
          <p className="text-4xl font-bold text-red-400">32</p>
          <p className="text-sm opacity-80 mt-2">Mostly LCD & Flex</p>
        </div>

        {/* Stock Summary */}
        <div className="
          bg-gradient-to-br from-[#003300]/80 to-[#005500]/40 
          p-6 rounded-2xl shadow-xl
          hover:shadow-2xl hover:scale-[1.02] duration-300
        ">
          <h3 className="text-xl font-semibold mb-2">Stock Summary</h3>
          <p className="text-4xl font-bold text-green-400">673 Items</p>
          <p className="text-sm opacity-80 mt-2">Updated today</p>
        </div>

      </div>

      {/* -------------------- MAIN CHART AREA -------------------- */}
      <div className="
        bg-gradient-to-br from-[#001f33]/80 to-[#003049]/40 
        p-8 rounded-2xl shadow-xl
      ">
        <h2 className="text-2xl font-semibold mb-4 capitalize">{filter} Progress Analysis</h2>

        {/* CHART PLACEHOLDER */}
        <div className="
          w-full h-64 
          border border-white/10 
          rounded-xl 
          flex items-center justify-center
          text-white/40
          bg-[#001219]/60
        ">
          Chart will appear here (connect Recharts / Chart.js)
        </div>
      </div>

      {/* -------------------- DETAILED HISTORY TABLE -------------------- */}
      <div className="
        mt-10 p-6 
        bg-gradient-to-br from-[#001f33]/70 to-[#003049]/40 
        rounded-2xl shadow-xl
      ">
        <h2 className="text-2xl font-semibold mb-4">Detailed Transactions</h2>

        <table className="w-full text-left">
          <thead>
            <tr className="text-white/70 border-b border-white/20">
              <th className="py-3">Date</th>
              <th>Item</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b border-white/10 hover:bg-white/5 duration-200">
              <td className="py-3">2025-02-10</td>
              <td>iPhone 12 Display</td>
              <td>Sale</td>
              <td>Rs 22,500</td>
              <td className="text-green-400 font-bold">Completed</td>
            </tr>

            <tr className="border-b border-white/10 hover:bg-white/5 duration-200">
              <td className="py-3">2025-02-09</td>
              <td>Vivo Charging Flex</td>
              <td>Return</td>
              <td>Rs -900</td>
              <td className="text-red-400 font-bold">Returned</td>
            </tr>

            <tr className="hover:bg-white/5 duration-200">
              <td className="py-3">2025-02-09</td>
              <td>Samsung A10 Battery</td>
              <td>Sale</td>
              <td>Rs 2,800</td>
              <td className="text-green-400 font-bold">Completed</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
