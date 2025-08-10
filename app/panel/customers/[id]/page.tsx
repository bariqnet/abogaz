'use client';
import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { useParams } from 'next/navigation';
import User from '@/models/User';
import { FaRegUser, FaPhone, FaRegEnvelope, FaMapPin } from 'react-icons/fa';
import Swal from 'sweetalert2';

type EditableCustomer = {
  fullName?: string;
  email?: string;
  phone?: string;
  city?: string;
  address?: string;
};

const Page = () => {
  const params = useParams();
  const id = params?.id as string;
  const [customer, setCustomer] = useState<User | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [form, setForm] = useState<EditableCustomer>({});
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(false);

  const loadCustomer = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const r = await axios.post(
        'https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/users/getusers',
        { id }
      );
      const parsed = JSON.parse(r.data.body);
      const user: User | undefined = parsed.results?.[0];
      if (user) {
        setCustomer(user);
      }
    } catch (e) {
      console.error(e);
      Swal.fire('خطأ', 'فشل تحميل بيانات العميل', 'error');
    }
    setLoading(false);
  }, [id]);

  useEffect(() => {
    loadCustomer();
  }, [loadCustomer]);

  const openEdit = () => {
    if (!customer) return;
    setForm({
      fullName: customer.fullName,
      email: customer.email,
      phone: customer.phone,
      city: (customer as any).city,
      address: (customer as any).address
    });
    setEditOpen(true);
  };

  const closeEdit = () => {
    if (saving) return;
    setEditOpen(false);
  };

  const saveHandler = async () => {
    if (!id) return;
    setSaving(true);
    try {
          console.log(form);

          console.log(customer);
 
      // Adjust update endpoint & payload to your backend contract
      const res = await axios.put(

    

        'https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/users',
 customer,
        { headers: { 'Content-Type': 'application/json' } }
      );
      if (res.data.statusCode && res.data.statusCode !== 200) {
        Swal.fire('خطأ', 'تعذر حفظ التعديلات', 'error');
      } else {
        Swal.fire('تم', 'تم حفظ التعديلات', 'success');
        setEditOpen(false);
        await loadCustomer();
      }
    } catch (e) {
      console.error(e);
      Swal.fire('خطأ', 'تعذر حفظ التعديلات', 'error');
    }
    setSaving(false);
  };

  return (
    <main className="drawer-content min-h-screen bg-gray-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
        <h1 className="text-3xl font-bold text-gray-900">تفاصيل العميل</h1>
        <div className="text-gray-500 mt-1 text-sm">
          {customer?.email || (loading ? '...' : '-')}
        </div>
        <button
          type="button"
          onClick={openEdit}
          disabled={!customer}
          className="mt-4 inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition disabled:opacity-50"
        >
          تعديل العميل
        </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-4 rounded-lg border bg-white flex flex-col items-center">
        <div className="text-xs text-gray-500 mb-1">إجمالي الطلبات</div>
        <div className="text-2xl font-semibold text-indigo-600">0</div>
        </div>
        <div className="p-4 rounded-lg border bg-white flex flex-col items-center">
        <div className="text-xs text-gray-500 mb-1">إجمالي المدفوعات</div>
        <div className="text-2xl font-semibold text-indigo-600">0</div>
        </div>
        <div className="p-4 rounded-lg border bg-white flex flex-col items-center">
        <div className="text-xs text-gray-500 mb-1">الرصيد الحالي</div>
        <div className="text-2xl font-semibold text-indigo-600">0</div>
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
          {customer?.phone || '-'}
        </span>
        </aside>
        <section className="flex-1 bg-white rounded-lg shadow border p-6">
        <h2 className="text-base font-semibold text-gray-900 mb-4">
          معلومات العميل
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
            {customer.phone}
            </span>
          </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
          <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-indigo-500"></div>
          <span className="text-gray-400">
            جاري تحميل بيانات العميل...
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
          <tr>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            123
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            2024-06-01
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm">
            <span className="inline-block px-2 py-1 rounded-full bg-green-50 text-green-700 font-medium">
              مكتمل
            </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            100$
            </td>
          </tr>
          </tbody>
        </table>
      </div>

      {/* Invoices & Payments */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Invoices */}
        <div className="bg-white rounded-lg shadow overflow-x-auto">
        <h3 className="text-base font-semibold text-gray-900 px-6 pt-6 pb-2">
          الفواتير
        </h3>
        <table className="min-w-full divide-y divide-gray-200 text-right">
          <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-xs font-medium text-gray-500">
            رقم الفاتورة
            </th>
            <th className="px-6 py-3 text-xs font-medium text-gray-500">
            التاريخ
            </th>
            <th className="px-6 py-3 text-xs font-medium text-gray-500">
            المبلغ
            </th>
            <th className="px-6 py-3 text-xs font-medium text-gray-500">
            الحالة
            </th>
          </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
          <tr>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            INV-001
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            2024-06-02
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            100$
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm">
            <span className="inline-block px-2 py-1 rounded-full bg-green-50 text-green-700 font-medium">
              مدفوع
            </span>
            </td>
          </tr>
          </tbody>
        </table>
        </div>

        {/* Payments */}
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <h3 className="text-base font-semibold text-gray-900 px-6 pt-6 pb-2">
          المدفوعات
          </h3>
          <table className="min-w-full divide-y divide-gray-200 text-right">
          <thead className="bg-gray-100">
            <tr>
            <th className="px-6 py-3 text-xs font-medium text-gray-500">
              رقم الدفع
            </th>
            <th className="px-6 py-3 text-xs font-medium text-gray-500">
              التاريخ
            </th>
            <th className="px-6 py-3 text-xs font-medium text-gray-500">
              المبلغ
            </th>
            <th className="px-6 py-3 text-xs font-medium text-gray-500">
              طريقة الدفع
            </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            <tr>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              PAY-001
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              2024-06-03
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              100$
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              بطاقة ائتمان
            </td>
            </tr>
          </tbody>
          </table>
        </div>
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
          <FaRegUser className="text-indigo-600" /> تعديل العميل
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
          className="rounded-lg border px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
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
          className="rounded-lg border px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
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
          className="rounded-lg border px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          value={customer?.phone || ''}
          onChange={e =>
            setCustomer(c => (c ? { ...c, phone: e.target.value } as User : c))
          }
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600 flex items-center gap-1">
          <FaMapPin /> المدينة
              </label>
              <input
          className="rounded-lg border px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          value={(customer as any)?.city || ''}
          onChange={e =>
            setCustomer(c =>
              c ? ({ ...c, city: e.target.value } as User) : c
            )
          }
              />
            </div>
            <div className="md:col-span-2 flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600 flex items-center gap-1">
          <FaMapPin /> العنوان
              </label>
              <input
          className="rounded-lg border px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          value={(customer as any)?.address || ''}
          onChange={e =>
            setCustomer(c =>
              c ? ({ ...c, address: e.target.value } as User) : c
            )
          }
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closeEdit}
              className="px-5 py-2 rounded-lg border text-indigo-600 border-indigo-600 hover:bg-indigo-50 text-sm font-medium disabled:opacity-50"
              disabled={saving}
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium disabled:opacity-50"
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