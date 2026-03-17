"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaPlus, FaSearch } from "react-icons/fa";
import { apiFetch } from "@/app/lib/api";

const Page = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({
      page: String(currentPage),
      pageSize: String(pageSize),
    });

    const request = searchTerm
      ? apiFetch<{ items: any[]; total: number }>(
          `/product/search?${params.toString()}&q=${encodeURIComponent(searchTerm)}`
        )
      : apiFetch<{ items: any[]; total: number }>(
          `/product?${params.toString()}&sortBy=createdAt&sortOrder=desc`
        );

    request
      .then((response) => {
        setProducts(response.items ?? []);
        const total = response.total ?? 0;
        setTotalItems(total);
        setTotalPages(total ? Math.ceil(total / pageSize) : 1);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [currentPage, searchTerm, pageSize]);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            المنتجات <span className="text-gray-400 text-xl">({totalItems})</span>
          </h1>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="flex items-center gap-2 text-sm text-gray-600">
              حجم الصفحة
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option value={10}>10</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
                <option value={1000}>1000</option>
              </select>
            </label>
            <div className="relative">
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 sm:w-60"
                placeholder="بحث عن المنتجات"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
            </div>
            <Link
              href="/panel/products/new-product"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90 hover:shadow-md"
            >
              <FaPlus className="text-xs" /> منتج جديد
            </Link>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="min-w-[900px] w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500">الصورة</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500">العنوان</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500">الفئة</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500">السعر</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500">المخزون</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500">العروض</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-400">
                    <div className="inline-block h-8 w-8 animate-spin rounded-full border-[3px] border-primary border-t-transparent" />
                  </td>
                </tr>
              ) : (
                products.map((item: any, index: any) => (
                  <tr
                    key={index}
                    className="cursor-pointer transition-colors hover:bg-gray-50"
                    onClick={() => {
                      window.location.href = "/panel/products/" + item._id;
                    }}
                  >
                    <td className="px-4 py-3">
                      <img
                        className="h-14 w-14 rounded-lg border border-gray-100 object-cover"
                        src={
                          "https://djd1yxrzsg3j5.cloudfront.net/public/" +
                          (item.img && item.img.length > 0 ? item.img[0] : `vsh/images/${item.sku}.jpg`)
                        }
                        onError={(e) => {
                          e.currentTarget.src = "/logo.png";
                        }}
                        alt="المنتج"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm font-medium text-gray-900">{item.nameAr}</div>
                      <div className="text-xs text-gray-500">{item.nameEn}</div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{item.cat?.nameAr || item.cat?.nameEn || ""}</td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.price}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{item.in_stock}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {item.specialoffer && (
                          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                            عرض خاص
                          </span>
                        )}
                        {item.bestseller && (
                          <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700">
                            الأكثر مبيعًا
                          </span>
                        )}
                        {!item.specialoffer && !item.bestseller && (
                          <span className="text-xs text-gray-400">-</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${
                          item.isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {item.isActive ? "فعال" : "غير فعال"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          {!loading && products.length === 0 && (
            <div className="p-12 text-center text-gray-400 text-sm">
              لا توجد منتجات.
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            السابق
          </button>
          <span className="text-sm text-gray-600">
            صفحة <span className="font-semibold">{currentPage}</span> من{" "}
            <span className="font-semibold">{totalPages}</span>
          </span>
          <button
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            التالي
          </button>
        </div>
      </div>
    </main>
  );
};

export default Page;
