'use client';
import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import User from '@/models/User';
import { FaRegUser, FaPhone, FaRegEnvelope } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { apiFetch, getStoredToken } from '@/app/lib/api';

const Page = () => {
  const params = useParams();
  const id = params?.id as string;
  const [customer, setCustomer] = useState<User | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const formatDate = (value?: string | Date) => {
    if (!value) return '-';
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return '-';
    return date.toLocaleString('ar-IQ');
  };

  const roleLabel = (role?: string) => {
    if (role === 'super_admin') return 'مدير عام';
    if (role === 'vendor') return 'مورد';
    if (role === 'user') return 'عميل';
    return role || '-';
  };

  const statusLabel = (status?: string) => {
    if (status === 'pending') return 'قيد الانتظار';
    if (status === 'accepted') return 'مقبول';
    if (status === 'delivered') return 'تم التسليم';
    return status || '-';
  };

  const loadCustomer = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const token = getStoredToken();
      const response = await apiFetch<{ items: User[] }>(
        `/users?_id=${id}&page=1&pageSize=1`,
        { token }
      );
      const user: User | undefined = response.items?.[0];
      if (user) {
        setCustomer(user);
      }
    } catch (e) {
      console.error(e);
      Swal.fire('خطأ', 'فشل تحميل بيانات المستخدم', 'error');
    }
    setLoading(false);
  }, [id]);

  const loadOrders = useCallback(async () => {
    if (!id) return;
    const token = getStoredToken();
    setOrdersLoading(true);
    try {
      const response = await apiFetch<{ items: any[] }>(
        `/order?userId=${id}&page=1&pageSize=200`,
        { token }
      );
      setOrders(response.items ?? []);
    } catch (error) {
      console.error(error);
    } finally {
      setOrdersLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadCustomer();
    loadOrders();
  }, [loadCustomer, loadOrders]);

  const openEdit = () => {
    if (!customer) return;
    setEditOpen(true);
  };

  const closeEdit = () => {
    if (saving) return;
    setEditOpen(false);
  };

  const confirmVendor = async () => {
    if (!id) return;
    const token = getStoredToken();
    if (!token) return;
    setActionLoading(true);
    try {
      const response = await apiFetch(`/users/${id}/confirm`, {
        method: 'PUT',
        body: { confirmB2b: true },
        token,
      });
      const message =
        typeof response === 'string' ? response : (response as any)?.message;
      if (message && !(response as any)?._id) {
        Swal.fire('خطأ', message, 'error');
        return;
      }
      Swal.fire('تم', 'تم تأكيد المورد بنجاح', 'success');
      setCustomer((prev) =>
        prev ? ({ ...prev, isB2bConfirmd: true } as User) : prev
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : 'حدث خطأ';
      Swal.fire('خطأ', message, 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const confirmEmail = async () => {
    if (!id) return;
    const token = getStoredToken();
    if (!token) return;
    setActionLoading(true);
    try {
      const response = await apiFetch(`/users/${id}/confirm`, {
        method: 'PUT',
        body: { confirmEmail: true },
        token,
      });
      const message =
        typeof response === 'string' ? response : (response as any)?.message;
      if (message && !(response as any)?._id) {
        Swal.fire('خطأ', message, 'error');
        return;
      }
      Swal.fire('تم', 'تم تأكيد البريد الإلكتروني', 'success');
      setCustomer((prev) =>
        prev ? ({ ...prev, isEmailVerified: true } as User) : prev
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : 'حدث خطأ';
      Swal.fire('خطأ', message, 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const toggleActive = async () => {
    if (!id || !customer) return;
    const token = getStoredToken();
    if (!token) return;
    setActionLoading(true);
    try {
      const response = await apiFetch(`/users/${id}`, {
        method: 'PUT',
        body: { isActive: !customer.isActive },
        token,
      });
      const message =
        typeof response === 'string' ? response : (response as any)?.message;
      if (message && !(response as any)?._id) {
        Swal.fire('خطأ', message, 'error');
        return;
      }
      setCustomer((prev) =>
        prev ? ({ ...prev, isActive: !prev.isActive } as User) : prev
      );
      Swal.fire('تم', 'تم تحديث حالة الحساب', 'success');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'حدث خطأ';
      Swal.fire('خطأ', message, 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const saveHandler = async () => {
    if (!id) return;
    setSaving(true);
    try {
      const token = getStoredToken();
      const payload: Record<string, unknown> = {
        fullName: customer?.fullName,
        email: customer?.email,
        phoneNumber: (customer as any)?.phoneNumber ?? (customer as any)?.phone,
        isActive: customer?.isActive,
      };
      if (customer?.role === 'vendor') {
        payload.plateNumber = (customer as any)?.plateNumber;
        payload.certificateNumber = (customer as any)?.certificateNumber;
      }
      const response = await apiFetch(`/users/${id}`, {
        method: 'PUT',
        body: payload,
        token,
      });
      const message =
        typeof response === 'string' ? response : (response as any)?.message;
      if (message && !(response as any)?._id) {
        Swal.fire('خطأ', message, 'error');
        return;
      }
      Swal.fire('تم', 'تم حفظ التعديلات', 'success');
      setEditOpen(false);
      await loadCustomer();
    } catch (e) {
      console.error(e);
      Swal.fire('خطأ', 'تعذر حفظ التعديلات', 'error');
    }
    setSaving(false);
  };

  const totalOrders = orders.length;
  const deliveredOrders = orders.filter((order) => order.status === 'delivered').length;
  const totalSpend = orders.reduce((sum, order) => {
    const value = typeof order.totalPrice === 'number'
      ? order.totalPrice
      : Number(order.totalPrice || 0);
    return sum + (Number.isNaN(value) ? 0 : value);
  }, 0);
  const totalSpendLabel = totalSpend.toLocaleString('ar-IQ');

  return (
    <main className="drawer-content min-h-screen bg-gray-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-8 py-10">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
        <div>
        <h1 className="text-3xl font-bold text-gray-900">تفاصيل المستخدم</h1>
        <div className="text-gray-500 mt-1 text-sm">
          {customer?._id || (loading ? '...' : '-')}
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 text-blue-700">
            {roleLabel(customer?.role)}
          </span>
          <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${customer?.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {customer?.isActive ? 'نشط' : 'غير نشط'}
          </span>
          <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${customer?.isEmailVerified ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
            {customer?.isEmailVerified ? 'البريد مؤكد' : 'البريد غير مؤكد'}
          </span>
          {customer?.role === 'vendor' && (
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${customer?.isB2bConfirmd ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
              {customer?.isB2bConfirmd ? 'مورد معتمد' : 'بانتظار اعتماد المورد'}
            </span>
          )}
        </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={openEdit}
            disabled={!customer || actionLoading}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition disabled:opacity-50"
          >
            تعديل المستخدم
          </button>
          {customer && (
            <button
              type="button"
              onClick={toggleActive}
              disabled={actionLoading}
              className="inline-flex items-center px-4 py-2 border rounded text-gray-700 hover:bg-gray-50 transition disabled:opacity-50"
            >
              {customer.isActive ? 'تعطيل الحساب' : 'تفعيل الحساب'}
            </button>
          )}
          {customer && customer.isEmailVerified === false && (
            <button
              type="button"
              onClick={confirmEmail}
              disabled={actionLoading}
              className="inline-flex items-center px-4 py-2 border border-amber-500 text-amber-600 rounded hover:bg-amber-50 transition disabled:opacity-50"
            >
              تأكيد البريد
            </button>
          )}
          {customer?.role === 'vendor' && !customer?.isB2bConfirmd && (
            <button
              type="button"
              onClick={confirmVendor}
              disabled={actionLoading}
              className="inline-flex items-center px-4 py-2 border border-amber-500 text-amber-600 rounded hover:bg-amber-50 transition disabled:opacity-50"
            >
              تأكيد المورد
            </button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-4 rounded-lg border bg-white flex flex-col items-center">
        <div className="text-xs text-gray-500 mb-1">إجمالي الطلبات</div>
        <div className="text-2xl font-semibold text-blue-600">
          {ordersLoading ? '...' : totalOrders}
        </div>
        </div>
        <div className="p-4 rounded-lg border bg-white flex flex-col items-center">
        <div className="text-xs text-gray-500 mb-1">إجمالي المبالغ</div>
        <div className="text-2xl font-semibold text-blue-600">
          {ordersLoading ? '...' : totalSpendLabel}
        </div>
        </div>
        <div className="p-4 rounded-lg border bg-white flex flex-col items-center">
        <div className="text-xs text-gray-500 mb-1">الطلبات المسلّمة</div>
        <div className="text-2xl font-semibold text-blue-600">
          {ordersLoading ? '...' : deliveredOrders}
        </div>
        </div>
      </div>

      {/* Customer Card */}
      <div className="flex flex-col md:flex-row gap-8 mb-8">
        <aside className="w-full md:w-1/4 bg-white rounded-lg shadow border p-6 flex flex-col items-center">
        <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-4">
          <span className="text-4xl text-gray-400">
          {customer?.fullName?.[0] || '?'}
          </span>
        </div>
        <h2 className="text-lg font-semibold text-gray-900 mb-1">
          {customer?.fullName || (loading ? '...' : '-')}
        </h2>
        <span className="text-xs text-gray-500 mb-2">
          {customer?.email || '-'}
        </span>
        <span className="text-xs text-gray-500">
          {customer?.phoneNumber || (customer as any)?.phone || '-'}
        </span>
        </aside>
        <section className="flex-1 bg-white rounded-lg shadow border p-6">
        <h2 className="text-base font-semibold text-gray-900 mb-4">
          معلومات المستخدم
        </h2>
        {customer ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <span className="block text-xs text-gray-500 mb-1">
            الاسم الكامل
            </span>
            <span className="font-medium text-gray-900">
            {customer.fullName}
            </span>
          </div>
          <div>
            <span className="block text-xs text-gray-500 mb-1">
            البريد الإلكتروني
            </span>
            <span className="font-medium text-gray-900">
            {customer.email}
            </span>
          </div>
          <div>
            <span className="block text-xs text-gray-500 mb-1">
            رقم الهاتف
            </span>
            <span className="font-medium text-gray-900">
            {customer.phoneNumber || (customer as any)?.phone}
            </span>
          </div>
          <div>
            <span className="block text-xs text-gray-500 mb-1">
            الدور
            </span>
            <span className="font-medium text-gray-900">
            {roleLabel(customer.role)}
            </span>
          </div>
          <div>
            <span className="block text-xs text-gray-500 mb-1">
            حالة الحساب
            </span>
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${customer.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {customer.isActive ? 'نشط' : 'غير نشط'}
            </span>
          </div>
          <div>
            <span className="block text-xs text-gray-500 mb-1">
            تأكيد البريد
            </span>
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${customer.isEmailVerified ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
            {customer.isEmailVerified ? 'مؤكد' : 'غير مؤكد'}
            </span>
          </div>
          {customer.role === 'vendor' && (
            <>
              <div>
                <span className="block text-xs text-gray-500 mb-1">
                اعتماد المورد
                </span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${customer.isB2bConfirmd ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                {customer.isB2bConfirmd ? 'معتمد' : 'بانتظار الاعتماد'}
                </span>
              </div>
              <div>
                <span className="block text-xs text-gray-500 mb-1">
                رقم اللوحة
                </span>
                <span className="font-medium text-gray-900">
                {(customer as any)?.plateNumber || '-'}
                </span>
              </div>
              <div>
                <span className="block text-xs text-gray-500 mb-1">
                رقم الشهادة
                </span>
                <span className="font-medium text-gray-900">
                {(customer as any)?.certificateNumber || '-'}
                </span>
              </div>
            </>
          )}
          <div>
            <span className="block text-xs text-gray-500 mb-1">
            تاريخ الإنشاء
            </span>
            <span className="font-medium text-gray-900">
            {formatDate(customer.createdAt)}
            </span>
          </div>
          <div>
            <span className="block text-xs text-gray-500 mb-1">
            آخر تحديث
            </span>
            <span className="font-medium text-gray-900">
            {formatDate(customer.updatedAt)}
            </span>
          </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
          <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-blue-500"></div>
          <span className="text-gray-400">
            جاري تحميل بيانات المستخدم...
          </span>
          </div>
        )}
        </section>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-lg shadow overflow-x-auto mb-8">
        <h3 className="text-base font-semibold text-gray-900 px-6 pt-6 pb-2">
        الطلبات
        </h3>
        <table className="min-w-full divide-y divide-gray-200 text-right">
          <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-xs font-medium text-gray-500">
            رقم الطلب
            </th>
            <th className="px-6 py-3 text-xs font-medium text-gray-500">
            التاريخ
            </th>
            <th className="px-6 py-3 text-xs font-medium text-gray-500">
            الحالة
            </th>
            <th className="px-6 py-3 text-xs font-medium text-gray-500">
            الإجمالي
            </th>
          </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
          {ordersLoading ? (
            <tr>
              <td colSpan={4} className="px-6 py-6 text-center text-sm text-gray-400">
                جاري تحميل الطلبات...
              </td>
            </tr>
          ) : orders.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-6 py-6 text-center text-sm text-gray-400">
                لا توجد طلبات.
              </td>
            </tr>
          ) : (
            orders.map((order: any) => (
              <tr
                key={order._id}
                className="hover:bg-gray-50 cursor-pointer"
                onClick={() => {
                  window.location.href = `/panel/orders/${order._id}`;
                }}
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {order._id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDate(order.createdAt)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 text-blue-700">
                    {statusLabel(order.status)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {order.totalPrice}
                </td>
              </tr>
            ))
          )}
          </tbody>
        </table>
      </div>
      </div>

      {editOpen && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={e => {
        if (e.target === e.currentTarget) closeEdit();
        }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        <div className="relative z-10 w-full max-w-xl bg-white rounded-xl shadow-lg border p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold flex items-center gap-2">
          <FaRegUser className="text-blue-600" /> تعديل المستخدم
          </h3>
          <button
          onClick={closeEdit}
          className="text-gray-400 hover:text-gray-600"
          aria-label="إغلاق"
          disabled={saving}
          >
          ✕
          </button>
        </div>
        <form
          className="space-y-5"
          onSubmit={e => {
            e.preventDefault();
            saveHandler();
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600 flex items-center gap-1">
          <FaRegUser /> الاسم الكامل
              </label>
              <input
          className="rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          value={customer?.fullName || ''}
          onChange={e =>
            setCustomer(c => (c ? { ...c, fullName: e.target.value } as User : c))
          }
          required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600 flex items-center gap-1">
          <FaRegEnvelope /> البريد الإلكتروني
              </label>
              <input
          type="email"
          className="rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          value={customer?.email || ''}
          onChange={e =>
            setCustomer(c => (c ? { ...c, email: e.target.value } as User : c))
          }
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600 flex items-center gap-1">
          <FaPhone /> رقم الهاتف
              </label>
              <input
          className="rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              value={customer?.phoneNumber || (customer as any)?.phone || ''}
          onChange={e =>
            setCustomer(c =>
              c ? ({ ...c, phoneNumber: e.target.value } as User) : c
            )
          }
              />
            </div>
            {customer?.role === 'vendor' && (
              <>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-600 flex items-center gap-1">
              رقم اللوحة
                  </label>
                  <input
              className="rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={(customer as any)?.plateNumber || ''}
              onChange={e =>
                setCustomer(c =>
                  c ? ({ ...c, plateNumber: e.target.value } as User) : c
                )
              }
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-600 flex items-center gap-1">
              رقم الشهادة
                  </label>
                  <input
              className="rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={(customer as any)?.certificateNumber || ''}
              onChange={e =>
                setCustomer(c =>
                  c ? ({ ...c, certificateNumber: e.target.value } as User) : c
                )
              }
                  />
                </div>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            <input
              id="active-toggle"
              type="checkbox"
              checked={customer?.isActive ?? true}
              onChange={(e) =>
                setCustomer(c => (c ? ({ ...c, isActive: e.target.checked } as User) : c))
              }
            />
            <label htmlFor="active-toggle" className="text-sm text-gray-600">
              الحساب نشط
            </label>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closeEdit}
              className="px-5 py-2 rounded-lg border text-blue-600 border-blue-600 hover:bg-blue-50 text-sm font-medium disabled:opacity-50"
              disabled={saving}
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium disabled:opacity-50"
              disabled={saving}
            >
              {saving ? 'حفظ...' : 'حفظ التعديلات'}
            </button>
          </div>
        </form>
        </div>
      </div>
      )}
    </main>
  );
};

export default Page;
