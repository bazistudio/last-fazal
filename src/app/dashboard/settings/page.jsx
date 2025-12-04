"use client";

import { useEffect, useState } from "react";

export default function SettingsPage() {
  const [theme, setTheme] = useState("dark");
  const [notifications, setNotifications] = useState(true);

  // --------------------------
  // Load Theme on First Render
  // --------------------------
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  // --------------------------
  // Change Theme
  // --------------------------
  const changeTheme = (value) => {
    setTheme(value);
    localStorage.setItem("theme", value);

    if (value === "dark") {
      document.documentElement.classList.add("dark");
    } else if (value === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      // system mode
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.classList.toggle("dark", prefersDark);
    }
  };

  return (
    <div className="min-h-screen bg-[#001219] dark:bg-gray-100 p-6 text-[#fdf0d5] dark:text-gray-900 transition-all duration-500">

      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* -------------------------------------------------------------- */}
        {/* THEME SETTINGS                                                */}
        {/* -------------------------------------------------------------- */}
        <div className="bg-gradient-to-br from-[#001f33]/80 to-[#003049]/40 dark:from-white dark:to-gray-200 p-6 rounded-2xl shadow-xl">
          <h2 className="text-xl font-semibold mb-4">Appearance</h2>

          <p className="opacity-80 mb-3">Select your theme:</p>

          <div className="flex gap-4">
            <button
              onClick={() => changeTheme("light")}
              className={`px-4 py-2 rounded-xl font-semibold duration-300 
                ${theme === "light"
                  ? "bg-yellow-400 text-black shadow-lg scale-105"
                  : "bg-[#003049] dark:bg-gray-300 text-white dark:text-black hover:bg-[#004065]"
                }`}
            >
              Light
            </button>

            <button
              onClick={() => changeTheme("dark")}
              className={`px-4 py-2 rounded-xl font-semibold duration-300 
                ${theme === "dark"
                  ? "bg-blue-700 text-white shadow-lg scale-105"
                  : "bg-[#003049] dark:bg-gray-300 text-white dark:text-black hover:bg-[#004065]"
                }`}
            >
              Dark
            </button>

            <button
              onClick={() => changeTheme("system")}
              className={`px-4 py-2 rounded-xl font-semibold duration-300 
                ${theme === "system"
                  ? "bg-green-600 text-white shadow-lg scale-105"
                  : "bg-[#003049] dark:bg-gray-300 text-white dark:text-black hover:bg-[#004065]"
                }`}
            >
              System
            </button>
          </div>
        </div>

        {/* -------------------------------------------------------------- */}
        {/* ACCOUNT SETTINGS                                              */}
        {/* -------------------------------------------------------------- */}
        <div className="bg-gradient-to-br from-[#001f33]/80 to-[#003049]/40 dark:from-white dark:to-gray-200 p-6 rounded-2xl shadow-xl">
          <h2 className="text-xl font-semibold mb-4">Account Settings</h2>

          <div className="space-y-4">
            <div>
              <label className="text-sm opacity-70">Your Name</label>
              <input
                type="text"
                placeholder="Enter name"
                className="w-full px-4 py-2 mt-2 rounded-xl bg-[#001219]/50 dark:bg-gray-100 border border-white/20 dark:border-gray-300"
              />
            </div>

            <div>
              <label className="text-sm opacity-70">Email Address</label>
              <input
                type="email"
                placeholder="Enter email"
                className="w-full px-4 py-2 mt-2 rounded-xl bg-[#001219]/50 dark:bg-gray-100 border border-white/20 dark:border-gray-300"
              />
            </div>

            <button className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-xl duration-200">
              Save Changes
            </button>
          </div>
        </div>

        {/* -------------------------------------------------------------- */}
        {/* NOTIFICATION SETTINGS                                         */}
        {/* -------------------------------------------------------------- */}
        <div className="bg-gradient-to-br from-[#001f33]/80 to-[#003049]/40 dark:from-white dark:to-gray-200 p-6 rounded-2xl shadow-xl">
          <h2 className="text-xl font-semibold mb-4">Notifications</h2>

          <div className="flex items-center justify-between">
            <span>Email Notifications</span>
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
              className="w-6 h-6 accent-blue-600"
            />
          </div>

          <p className="text-sm opacity-70 mt-3">Receive updates for sales, stock, alerts.</p>
        </div>

        {/* -------------------------------------------------------------- */}
        {/* SECURITY SETTINGS                                             */}
        {/* -------------------------------------------------------------- */}
        <div className="bg-gradient-to-br from-[#001f33]/80 to-[#003049]/40 dark:from-white dark:to-gray-200 p-6 rounded-2xl shadow-xl">
          <h2 className="text-xl font-semibold mb-4">Security</h2>

          <div className="space-y-4">
            <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-2 rounded-xl duration-200">
              Change Password
            </button>

            <button className="w-full bg-green-700 hover:bg-green-900 text-white py-2 rounded-xl duration-200">
              Enable Two-Factor Authentication
            </button>

            <button className="w-full bg-indigo-700 hover:bg-indigo-800 text-white py-2 rounded-xl duration-200">
              View Login History
            </button>
          </div>
        </div>

        {/* -------------------------------------------------------------- */}
        {/* DATA BACKUP                                                   */}
        {/* -------------------------------------------------------------- */}
        <div className="bg-gradient-to-br from-[#001f33]/80 to-[#003049]/40 dark:from-white dark:to-gray-200 p-6 rounded-2xl shadow-xl">
          <h2 className="text-xl font-semibold mb-4">Data Backup</h2>

          <p className="text-sm opacity-80 mb-3">Backup or export product, client, sale data.</p>

          <button className="bg-blue-700 hover:bg-blue-900 text-white px-4 py-2 rounded-xl duration-200 mr-3">
            Backup Now
          </button>

          <button className="bg-green-700 hover:bg-green-900 text-white px-4 py-2 rounded-xl duration-200">
            Export CSV
          </button>
        </div>

        {/* -------------------------------------------------------------- */}
        {/* DELETE ACCOUNT                                                */}
        {/* -------------------------------------------------------------- */}
        <div className="bg-gradient-to-br from-[#330000]/80 to-[#550000]/40 p-6 rounded-2xl shadow-xl border border-red-500/20">
          <h2 className="text-xl font-semibold mb-4 text-red-400">Danger Zone</h2>

          <p className="text-sm opacity-80 mb-4">
            Once deleted, your account cannot be recovered.
          </p>

          <button className="bg-red-700 hover:bg-red-900 text-white px-4 py-2 rounded-xl duration-300">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
