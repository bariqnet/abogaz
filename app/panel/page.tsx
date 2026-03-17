'use client'

import {
  Package,
  CheckCircle,
  Loader2,
  Users,
  ShoppingCart,
  Clock,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { apiFetch, getStoredToken } from '@/app/lib/api'

const STATUS_LABELS: Record<string, string> = {
  pending: 'قيد الانتظار',
  accepted: 'تمت الموافقة',
  delivered: 'تم التوصيل',
}

const MONTH_NAMES = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
]

export default function Dashboard() {
  const [loading, setLoading] = useState(true)
  const [orders, setOrders] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [customers, setCustomers] = useState<any[]>([])

  useEffect(() => {
    const token = getStoredToken()
    if (!token) return

    const fetchOrders = apiFetch<{ items: any[]; total?: number }>('/order?page=1&pageSize=500', { token })
      .then((res) => setOrders(res.items ?? []))
      .catch((e) => console.error('orders error:', e))

    const fetchProducts = apiFetch<{ items: any[]; total?: number }>('/product?page=1&pageSize=10&sortBy=createdAt&sortOrder=desc', { token })
      .then((res) => setProducts(res.items ?? []))
      .catch((e) => console.error('products error:', e))

    const fetchCustomers = apiFetch<{ items: any[]; total?: number }>('/users?page=1&pageSize=10&sortBy=createdAt&sortOrder=desc', { token })
      .then((res) => setCustomers(res.items ?? []))
      .catch((e) => console.error('customers error:', e))

    Promise.all([fetchOrders, fetchProducts, fetchCustomers])
      .finally(() => setLoading(false))
  }, [])

  // Count orders by status
  const orderStats = orders.reduce<Record<string, number>>((acc, o) => {
    const s = o.status || 'pending'
    acc[s] = (acc[s] || 0) + 1
    return acc
  }, {})

  // Monthly orders (last 6 months)
  const monthlyData = (() => {
    const now = new Date()
    const months: { month: string; orders: number }[] = []
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      const count = orders.filter((o) => {
        if (!o.createdAt) return false
        const od = new Date(o.createdAt)
        return `${od.getFullYear()}-${String(od.getMonth() + 1).padStart(2, '0')}` === key
      }).length
      months.push({ month: MONTH_NAMES[d.getMonth()], orders: count })
    }
    return months
  })()

  const totalRevenue = orders
    .filter((o) => o.status !== 'canceled')
    .reduce((sum, o) => sum + (Number(o.totalPrice) || 0), 0)

  const statCards = [
    { key: 'pending', label: 'قيد الانتظار', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', value: orderStats.pending || 0 },
    { key: 'accepted', label: 'تمت الموافقة', icon: Package, color: 'text-blue-600', bg: 'bg-blue-50', value: orderStats.accepted || 0 },
    { key: 'delivered', label: 'تم التوصيل', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', value: orderStats.delivered || 0 },
  ]

  const statusData = statCards
    .filter((s) => s.value > 0)
    .map((s) => ({ name: s.label, value: s.value }))

  const COLORS = ['#F59E0B', '#3B82F6', '#10B981']

  const recentOrders = orders.slice(0, 5)
  const recentCustomers = customers.slice(0, 5)
  const recentProducts = products.slice(0, 5)

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="text-center space-y-3">
          <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto" />
          <p className="text-sm text-gray-500">جاري تحميل البيانات...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6 sm:text-3xl">
        لوحة التحكم
      </h1>

      {/* Summary row */}
      <section className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="rounded-lg bg-primary/10 p-3">
            <ShoppingCart size={22} className="text-primary" />
          </div>
          <div>
            <p className="text-xs text-gray-500">إجمالي الطلبات</p>
            <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="rounded-lg bg-emerald-50 p-3">
            <CheckCircle size={22} className="text-emerald-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">الإيرادات</p>
            <p className="text-2xl font-bold text-gray-900">
              {totalRevenue.toLocaleString()} <span className="text-sm font-normal text-gray-400">د.ع</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="rounded-lg bg-blue-50 p-3">
            <Users size={22} className="text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">العملاء</p>
            <p className="text-2xl font-bold text-gray-900">{customers.length}+</p>
          </div>
        </div>
      </section>

      {/* Stats cards */}
      <section className="grid grid-cols-3 gap-3 sm:gap-4 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.key}
              className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className={`mb-3 inline-flex rounded-lg p-2.5 ${stat.bg}`}>
                <Icon size={20} className={stat.color} />
              </div>
              <p className="text-xs text-gray-500">{stat.label}</p>
              <p className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl">
                {stat.value}
              </p>
            </div>
          )
        })}
      </section>

      {/* Charts */}
      <section className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2 mb-8">
        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4 sm:text-lg">
            الطلبات حسب الشهر
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Bar dataKey="orders" fill="#008060" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4 sm:text-lg">
            توزيع حالات الطلبات
          </h2>
          {statusData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={50}
                  fill="#8884d8"
                  dataKey="value"
                  label
                >
                  {statusData.map((_entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-[250px] items-center justify-center text-sm text-gray-400">
              لا توجد بيانات
            </div>
          )}
        </div>
      </section>

      {/* Recent data */}
      <section className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
        {/* Recent orders */}
        <div className="rounded-xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3 sm:px-6">
            <h2 className="text-base font-semibold text-gray-800">آخر الطلبات</h2>
            <Link href="/panel/orders" className="text-xs font-medium text-primary hover:underline">عرض الكل</Link>
          </div>
          <ul className="divide-y divide-gray-100">
            {recentOrders.length === 0 && (
              <li className="p-6 text-center text-sm text-gray-400">لا توجد طلبات</li>
            )}
            {recentOrders.map((order) => (
              <li key={order._id}>
                <Link
                  href={`/panel/orders/${order._id}`}
                  className="flex items-center justify-between px-4 py-3 transition-colors hover:bg-gray-50 sm:px-6"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">{order.user?.fullName || '-'}</p>
                    <p className="text-xs text-gray-500">
                      {order.orderNumber && <span className="font-mono">#{order.orderNumber} · </span>}
                      {STATUS_LABELS[order.status] || order.status}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">
                    {Number(order.totalPrice || 0).toLocaleString()} <span className="text-xs font-normal text-gray-400">د.ع</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Recent customers */}
        <div className="rounded-xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3 sm:px-6">
            <h2 className="text-base font-semibold text-gray-800">آخر العملاء</h2>
            <Link href="/panel/customers" className="text-xs font-medium text-primary hover:underline">عرض الكل</Link>
          </div>
          <ul className="divide-y divide-gray-100">
            {recentCustomers.length === 0 && (
              <li className="p-6 text-center text-sm text-gray-400">لا يوجد عملاء</li>
            )}
            {recentCustomers.map((customer) => (
              <li key={customer._id}>
                <Link
                  href={`/panel/customers/${customer._id}`}
                  className="flex items-center justify-between px-4 py-3 transition-colors hover:bg-gray-50 sm:px-6"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">{customer.fullName || '-'}</p>
                    <p className="text-xs text-gray-500">{customer.phoneNumber || '-'}</p>
                  </div>
                  <span className="text-[10px] text-gray-400">{customer.role}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Recent products */}
        <div className="rounded-xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3 sm:px-6">
            <h2 className="text-base font-semibold text-gray-800">آخر المنتجات</h2>
            <Link href="/panel/products" className="text-xs font-medium text-primary hover:underline">عرض الكل</Link>
          </div>
          <ul className="divide-y divide-gray-100">
            {recentProducts.length === 0 && (
              <li className="p-6 text-center text-sm text-gray-400">لا توجد منتجات</li>
            )}
            {recentProducts.map((product) => (
              <li key={product._id}>
                <Link
                  href={`/panel/products/${product._id}`}
                  className="flex items-center justify-between px-4 py-3 transition-colors hover:bg-gray-50 sm:px-6"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">{product.nameAr || product.nameEn || '-'}</p>
                    <p className="text-xs text-gray-500">{product.cat?.nameAr || product.cat?.nameEn || '-'}</p>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">
                    {Number(product.price || 0).toLocaleString()} <span className="text-xs font-normal text-gray-400">د.ع</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
