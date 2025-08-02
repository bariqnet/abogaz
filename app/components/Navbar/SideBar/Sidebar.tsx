'use client'

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Amplify } from "aws-amplify";
import config from '../../../aws-exports';
import UseAuthStore from "@/app/store";
import { fetchAuthSession, fetchUserAttributes, getCurrentUser, signOut } from "aws-amplify/auth";
import axios from "axios";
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
  FaCashRegister,
} from "react-icons/fa";

Amplify.configure(config, { ssr: true });

const Sidebar = () => {
  const userStore = UseAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAuthSession()
      .then(async (session) => {
        // session check
      })
      .catch(() => {
        window.location.href = "/login";
      });

    getCurrentUser()
      .then(async (user) => {
        const userAttributes = await fetchUserAttributes();
        try {
          const headers = { "Content-Type": "application/json" };
          axios
            .post(
              "https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/users/getuserbyemail",
              { email: userAttributes.email },
              { headers }
            )
            .then((response) => {
              userStore.setUser(JSON.parse(response.data.body)[0]);
              setLoading(false);
            })
            .catch(() => setLoading(false));
        } catch {
          setLoading(false);
          window.location.href = "/login";
        }
      })
      .catch(() => {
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
      <nav className="flex h-screen w-60 flex-col justify-between bg-white border-r border-gray-200 px-4  shadow-lg" dir="rtl">
        <div>
          <div className="flex items-center   px-2">
            <img src="../../logo.png" width={120} alt="الشعار" className="mx-auto" />
          </div>
          <ul className="space-y-1">
            {userStore.user?.role === "admin" && (
              <>
                <li>
                  <Link href="/pos" className="flex items-center gap-3 px-4 py-3   bg-indigo-600 hover:bg-gray-100 text-white font-semibold transition">
                    <FaCashRegister className=" text-white" /> POS
                  </Link>
                </li>     <li>
                  <Link href="/panel/products" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaHome className="text-indigo-600" /> الرئيسية
                  </Link>
                </li>
                <li>
                  <Link href="/panel/products" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaBoxOpen className="text-indigo-600" /> المنتجات
                  </Link>
                </li>
                <li>
                  <Link href="/panel/categories" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaTags className="text-indigo-600" /> الأصناف
                  </Link>
                </li>
                <li>
                    <Link href="/panel/invoices" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaFileInvoice className="text-indigo-600" /> الفواتير
                    </Link>
                </li>
                   <li>
                  <Link href="/panel/customers" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaWarehouse className="text-indigo-600" /> الزبائن
                  </Link>
                </li>
                <li>
                  <Link href="/panel/brands" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaBuilding className="text-indigo-600" /> العلامات التجارية
                  </Link>
                </li>
                <li>
                  <Link href="/panel/orders" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaClipboardList className="text-indigo-600" /> الطلبات
                  </Link>
                </li>
              </>
            )}
            {userStore.user?.role === "depo" && (
              <>
                <li>
                  <Link href="/panel/depo-orders" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaClipboardList className="text-indigo-600" /> الطلبات
                  </Link>
                </li>
                <li>
                  <Link href="/panel/depo-update" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold transition">
                    <FaCog className="text-indigo-600" /> تحديث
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
            <FaCog className="text-indigo-600" /> الإعدادات
          </Link>
          <button
            className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-800 font-semibold w-full transition"
            onClick={() => {
              signOut();
              userStore.logout();
              window.location.href = "/login";
            }}
          >
            <FaSignOutAlt className="text-indigo-600" /> تسجيل الخروج
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
