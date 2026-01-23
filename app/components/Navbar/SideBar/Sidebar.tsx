'use client'

import Link from "next/link";
import React, { useEffect, useState } from "react";
import UseAuthStore from "@/app/store";
import { apiFetch, getStoredToken } from "@/app/lib/api";
import {
  FaHome,
  FaBoxOpen,
  FaTags,
  FaWarehouse,
  FaBuilding,
  FaClipboardList,
  FaCog,
  FaRegUser,
  FaSignOutAlt,
  FaFileInvoice,
} from "react-icons/fa";

const Sidebar = () => {
  const userStore = UseAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      window.location.href = "/login";
      return;
    }
    apiFetch<{ user: any }>("/auth/me", { token })
      .then((response) => {
        userStore.setUser(response.user ?? null);
        setLoading(false);
      })
      .catch(() => {
        userStore.logout();
        window.localStorage.removeItem("gas_admin_token");
        window.localStorage.removeItem("token");
        window.location.href = "/login";
      });
  }, []);

  if (loading) {
    return (
      <div className="absolute flex h-full w-full top-0 justify-center bg-white z-50">
        <span className="loading loading-ring loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="drawer-side">
      <label htmlFor="my-drawer" className="drawer-overlay"></label>
      <nav className="flex min-h-screen w-64 flex-col justify-between overflow-y-auto bg-white border-r border-gray-200 px-4 pb-6 shadow-lg" dir="rtl">
        <div>
          <div className="flex items-center   px-2">
            <img src="../../logo.png" width={120} alt="الشعار" className="mx-auto" />
          </div>
          <ul className="space-y-1">
            {["super_admin", "admin"].includes(userStore.user?.role || "") && (
              <>
               <li>
                  <Link href="/panel/products" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaHome className="text-blue-600" /> الرئيسية
                  </Link>
                </li>
                <li>
                  <Link href="/panel/products" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaBoxOpen className="text-blue-600" /> المنتجات
                  </Link>
                </li>
                <li>
                  <Link href="/panel/categories" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaTags className="text-blue-600" /> الأصناف
                  </Link>
                </li>
                <li>
                    <Link href="/panel/invoices" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaFileInvoice className="text-blue-600" /> الفواتير
                    </Link>
                </li>
                   <li>
                  <Link href="/panel/customers" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaWarehouse className="text-blue-600" /> الزبائن
                  </Link>
                </li>
                <li>
                  <Link href="/panel/brands" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaBuilding className="text-blue-600" /> العلامات التجارية
                  </Link>
                </li>
                <li>
                  <Link href="/panel/orders" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaClipboardList className="text-blue-600" /> الطلبات
                  </Link>
                </li>
              </>
            )}
            {["vendor", "depo"].includes(userStore.user?.role || "") && (
              <>
                <li>
                  <Link href="/panel/depo-orders" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaClipboardList className="text-blue-600" /> الطلبات
                  </Link>
                </li>
                <li>
                  <Link href="/panel/depo-update" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaCog className="text-blue-600" /> تحديث
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
        <div className="space-y-2 border-t border-gray-200 pt-6">
          <div className="flex items-center gap-2 px-4 py-2 text-gray-500">
            <FaRegUser />
            <span className="text-gray-800 font-medium">{userStore.user?.fullName}</span>
          </div>
          <Link href="/panel/settings" className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
            <FaCog className="text-blue-600" /> الإعدادات
          </Link>
          <button
            className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold w-full transition"
            onClick={() => {
              userStore.logout();
              window.localStorage.removeItem("gas_admin_token");
              window.localStorage.removeItem("token");
              window.location.href = "/login";
            }}
          >
            <FaSignOutAlt className="text-blue-600" /> تسجيل الخروج
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
