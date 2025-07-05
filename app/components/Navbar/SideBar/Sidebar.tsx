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
      <nav className="flex h-screen w-72 flex-col justify-between bg-white border-r px-4 py-8">
        <div>
          <div className="flex items-center mb-8 px-2">
            <img src="../../logo.png" width={140} alt="Logo" />
          </div>
          <ul className="space-y-2">
            {userStore.user?.role === "admin" && (
              <>
                <li>
                  <Link href="/panel/products" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 text-gray-800 font-medium">
                    <FaHome /> Home
                  </Link>
                </li>
                <li>
                  <Link href="/panel/products" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 text-gray-800 font-medium">
                    <FaBoxOpen /> Products
                  </Link>
                </li>
                <li>
                  <Link href="/panel/categories" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 text-gray-800 font-medium">
                    <FaTags /> Categories
                  </Link>
                </li>
                <li>
                  <Link href="/panel/customers" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 text-gray-800 font-medium">
                    <FaWarehouse /> Customers
                  </Link>
                </li>
                <li>
                  <Link href="/panel/brands" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 text-gray-800 font-medium">
                    <FaBuilding /> Brands
                  </Link>
                </li>
                <li>
                  <Link href="/panel/orders" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 text-gray-800 font-medium">
                    <FaClipboardList /> Orders
                  </Link>
                </li>
              </>
            )}
            {userStore.user?.role === "depo" && (
              <>
                <li>
                  <Link href="/panel/depo-orders" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 text-gray-800 font-medium">
                    <FaClipboardList /> Orders
                  </Link>
                </li>
                <li>
                  <Link href="/panel/depo-update" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 text-gray-800 font-medium">
                    <FaCog /> Update
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
        <div className="space-y-2 border-t pt-4">
          <div className="flex items-center gap-2 px-3 py-2 text-gray-500">
            <FaRegUser />
            <span>{userStore.user?.fullName}</span>
          </div>
          <Link href="/panel/settings" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 text-gray-800 font-medium">
            <FaCog /> Settings
          </Link>
          <button
            className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 text-gray-800 font-medium w-full"
            onClick={() => {
              signOut();
              userStore.logout();
              window.location.href = "/login";
            }}
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
