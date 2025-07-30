'use client';
import User from '@/models/User';
import axios from 'axios';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'

const Page = () => {

  const {id} = useParams(); // Example ID, replace with actual logic to get ID
  const [customerId, setCustomerId] =  useState<User>();

  useEffect(() => {
    axios.post('https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/users/getusers',{id:id}).then((response) => {
      // Adjust parsing as per your API response
      // Assuming response.data.body is a JSON string
      setCustomerId(JSON.parse(response.data.body).results[0]);
    });
  }, []);

  return (
    <main className="drawer-content min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              تفاصيل العميل
            </h1>
            <div className="text-gray-500 mt-1 text-sm">{customerId?.email || "..."}</div>
          </div>
          <button className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">
            تعديل العميل
          </button>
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
                {customerId?.fullName?.[0] || "?"}
              </span>
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-1">{customerId?.fullName || "..."}</h2>
            <span className="text-xs text-gray-500 mb-2">{customerId?.email || "..."}</span>
            <span className="text-xs text-gray-500">{customerId?.phone || "..."}</span>
          </aside>
          <section className="flex-1 bg-white rounded-lg shadow border p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">معلومات العميل</h2>
            {customerId ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <span className="block text-xs text-gray-500 mb-1">الاسم الكامل</span>
                  <span className="font-medium text-gray-900">{customerId.fullName}</span>
                </div>
                <div>
                  <span className="block text-xs text-gray-500 mb-1">البريد الإلكتروني</span>
                  <span className="font-medium text-gray-900">{customerId.email}</span>
                </div>
                <div>
                  <span className="block text-xs text-gray-500 mb-1">رقم الهاتف</span>
                  <span className="font-medium text-gray-900">{customerId.phone}</span>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-indigo-500"></div>
                <span className="text-gray-400">جاري تحميل بيانات العميل...</span>
              </div>
            )}
          </section>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-lg shadow overflow-x-auto mb-8">
          <h3 className="text-base font-semibold text-gray-900 px-6 pt-6 pb-2">الطلبات</h3>
          <table className="min-w-full divide-y divide-gray-200 text-right">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-gray-500">رقم الطلب</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500">التاريخ</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500">الحالة</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500">الإجمالي</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">123</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2024-06-01</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className="inline-block px-2 py-1 rounded-full bg-green-50 text-green-700 font-medium">مكتمل</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">100$</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Invoices & Payments */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Invoices Table */}
          <div className="bg-white rounded-lg shadow overflow-x-auto">
            <h3 className="text-base font-semibold text-gray-900 px-6 pt-6 pb-2">الفواتير</h3>
            <table className="min-w-full divide-y divide-gray-200 text-right">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500">رقم الفاتورة</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500">التاريخ</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500">المبلغ</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500">الحالة</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">INV-001</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2024-06-02</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">100$</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className="inline-block px-2 py-1 rounded-full bg-green-50 text-green-700 font-medium">مدفوع</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* Payments Table */}
          <div className="bg-white rounded-lg shadow overflow-x-auto">
            <h3 className="text-base font-semibold text-gray-900 px-6 pt-6 pb-2">المدفوعات</h3>
            <table className="min-w-full divide-y divide-gray-200 text-right">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500">رقم الدفع</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500">التاريخ</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500">المبلغ</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500">طريقة الدفع</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">PAY-001</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2024-06-03</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">100$</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">بطاقة ائتمان</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Page