"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import Swal from "sweetalert2";
import { apiFetch, getStoredToken } from "@/app/lib/api";
import Link from "next/link";

const Page = () => {
  const { id } = useParams() as { id?: string | string[] };
  const orderId = Array.isArray(id) ? id[0] : id;
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [status, setStatus] = useState("pending");

  const formatDate = (dateString?: string) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return format(date, "dd.MM.yyyy - H:mm a");
  };

  useEffect(() => {
    if (!orderId) return;
    const token = getStoredToken();
    setLoading(true);
    apiFetch<{ items: any[] }>(`/order?_id=${orderId}&page=1&pageSize=1`, {
      token,
    })
      .then((response) => {
        const item = response.items?.[0];
        if (item) {
          setOrder(item);
          setStatus(item.status || "pending");
        }
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [orderId]);

  const saveStatus = async () => {
    if (!orderId) return;
    setUpdating(true);
    try {
      const token = getStoredToken();
      const response = await apiFetch(`/order/${orderId}`, {
        method: "PUT",
        body: { status },
        token,
      });
      const message =
        typeof response === "string" ? response : (response as any)?.message;
      if (message && !(response as any)?._id) {
        Swal.fire("خطأ", message, "error");
        return;
      }
      Swal.fire("تم", "تم تحديث الحالة", "success");
      setOrder((prev: any) => ({ ...prev, status }));
    } catch (error) {
      const message = error instanceof Error ? error.message : "حدث خطأ";
      Swal.fire("خطأ", message, "error");
    } finally {
      setUpdating(false);
    }
  };

  if (loading || !order) {
    return (
      <main className="drawer-content min-h-screen bg-gray-50" dir="rtl">
        <div className="flex h-full items-center justify-center p-10 text-gray-500">
          جاري تحميل الطلب...
        </div>
      </main>
    );
  }

  return (
    <main className="drawer-content min-h-screen bg-gray-50" dir="rtl">
      <div className="max-w-6xl mx-auto px-8 py-10 space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">تفاصيل الطلب</h1>
            <p className="text-sm text-gray-500">رقم الطلب: {order._id}</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              className="border rounded px-3 py-2 bg-white"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="pending">pending</option>
              <option value="accepted">accepted</option>
              <option value="delivered">delivered</option>
            </select>
            <button
              onClick={saveStatus}
              className="px-4 py-2 bg-blue-600 text-white rounded"
              disabled={updating}
            >
              {updating ? "جاري الحفظ..." : "حفظ الحالة"}
            </button>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded shadow p-4">
            <div className="text-xs text-gray-500 mb-1">العميل</div>
            <div className="font-medium">{order.user?.fullName || "-"}</div>
          </div>
          <div className="bg-white rounded shadow p-4">
            <div className="text-xs text-gray-500 mb-1">الحالة</div>
            <div className="font-medium">{order.status}</div>
          </div>
          <div className="bg-white rounded shadow p-4">
            <div className="text-xs text-gray-500 mb-1">الإجمالي</div>
            <div className="font-medium">{order.totalPrice}</div>
          </div>
          <div className="bg-white rounded shadow p-4">
            <div className="text-xs text-gray-500 mb-1">تاريخ الإنشاء</div>
            <div className="font-medium">{formatDate(order.createdAt)}</div>
          </div>
          <div className="bg-white rounded shadow p-4">
            <div className="text-xs text-gray-500 mb-1">طريقة الدفع</div>
            <div className="font-medium">{order.paymentType || "-"}</div>
          </div>
          <div className="bg-white rounded shadow p-4">
            <div className="text-xs text-gray-500 mb-1">العملة</div>
            <div className="font-medium">{order.currency || "-"}</div>
          </div>
        </section>

        <section className="bg-white rounded shadow p-6">
          <h2 className="text-lg font-semibold mb-4">عنوان الشحن</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
            <div>الاسم: {order.address?.name || "-"}</div>
            <div>الهاتف: {order.address?.tel || "-"}</div>
            <div>المدينة: {order.address?.city || "-"}</div>
            <div>العنوان: {order.address?.address || "-"}</div>
            <div className="md:col-span-2">تفاصيل: {order.address?.details || "-"}</div>
          </div>
        </section>

        <section className="bg-white rounded shadow p-6">
          <h2 className="text-lg font-semibold mb-4">العناصر</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-right">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-xs font-medium text-gray-500">المنتج</th>
                  <th className="px-4 py-2 text-xs font-medium text-gray-500">الكمية</th>
                  <th className="px-4 py-2 text-xs font-medium text-gray-500">السعر</th>
                  <th className="px-4 py-2 text-xs font-medium text-gray-500">الإجمالي</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(order.items || []).map((item: any, index: number) => (
                  <tr key={index}>
                    <td className="px-4 py-2 text-sm text-gray-700">
                      {item.product?.nameAr || item.product?.nameEn || item.productId}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-700">{item.count}</td>
                    <td className="px-4 py-2 text-sm text-gray-700">{item.price}</td>
                    <td className="px-4 py-2 text-sm text-gray-700">{item.totalPrice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="flex justify-end">
          <Link
            href="/panel/depo-orders"
            className="px-4 py-2 border rounded text-gray-700"
          >
            رجوع
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Page;
