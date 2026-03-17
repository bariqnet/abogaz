'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
import React, { useEffect, useState } from "react"
import UseAuthStore from "@/app/store"
import { apiFetch, getStoredToken } from "@/app/lib/api"
import {
  Home,
  Package,
  Tags,
  FileText,
  Users,
  Building2,
  ClipboardList,
  Settings,
  LogOut,
  User,
  RefreshCw,
  X,
} from "lucide-react"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const adminLinks = [
  { href: "/panel", icon: Home, label: "الرئيسية" },
  { href: "/panel/products", icon: Package, label: "المنتجات" },
  { href: "/panel/categories", icon: Tags, label: "الأصناف" },
  { href: "/panel/invoices", icon: FileText, label: "الفواتير" },
  { href: "/panel/customers", icon: Users, label: "الزبائن" },
  { href: "/panel/brands", icon: Building2, label: "العلامات التجارية" },
  { href: "/panel/orders", icon: ClipboardList, label: "الطلبات" },
]

const vendorLinks = [
  { href: "/panel/depo-orders", icon: ClipboardList, label: "الطلبات" },
  { href: "/panel/depo-update", icon: RefreshCw, label: "تحديث" },
]

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const userStore = UseAuthStore()
  const [loading, setLoading] = useState(true)
  const pathname = usePathname()

  useEffect(() => {
    // If user is already in the store, skip the API call
    if (userStore.user) {
      setLoading(false)
      return
    }
    const token = getStoredToken()
    if (!token) {
      window.location.href = "/login"
      return
    }
    apiFetch<{ user: any }>("/auth/me", { token })
      .then((response) => {
        if (response.user) {
          userStore.setUser(response.user)
        }
        setLoading(false)
      })
      .catch(() => {
        userStore.logout()
        window.localStorage.removeItem("gas_admin_token")
        window.localStorage.removeItem("token")
        window.location.href = "/login"
      })
  }, [])

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  const links = ["super_admin", "admin"].includes(userStore.user?.role || "")
    ? adminLinks
    : vendorLinks

  const isActive = (href: string) => {
    if (href === "/panel") return pathname === "/panel"
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`fixed top-0 right-0 z-50 flex h-full w-64 flex-col border-l border-gray-200 bg-white transition-transform duration-300 ease-in-out lg:z-30 lg:translate-x-0 lg:shadow-none ${
          isOpen ? "translate-x-0 shadow-2xl" : "translate-x-full"
        }`}
      >
        {/* Mobile close button */}
        <button
          onClick={onClose}
          className="absolute left-3 top-4 rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 lg:hidden"
        >
          <X size={20} />
        </button>

        {/* Logo */}
        <div className="flex items-center justify-center border-b border-gray-100 px-4 py-5">
          <img src="/logo.png" width={100} alt="الشعار" />
        </div>

        {/* Navigation links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {links.map((link) => {
              const Icon = link.icon
              const active = isActive(link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                      active
                        ? "bg-primary/10 text-primary shadow-sm"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <Icon
                      size={18}
                      className={active ? "text-primary" : "text-gray-400"}
                    />
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* User footer */}
        <div className="border-t border-gray-100 p-3 space-y-1">
          <div className="flex items-center gap-3 rounded-xl px-4 py-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <User size={16} />
            </div>
            <span className="truncate text-sm font-medium text-gray-800">
              {userStore.user?.fullName}
            </span>
          </div>

          <Link
            href="/panel/settings"
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
          >
            <Settings size={18} className="text-gray-400" />
            الإعدادات
          </Link>

          <button
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
            onClick={() => {
              userStore.logout()
              window.localStorage.removeItem("gas_admin_token")
              window.localStorage.removeItem("token")
              window.location.href = "/login"
            }}
          >
            <LogOut size={18} />
            تسجيل الخروج
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
