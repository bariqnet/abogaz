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
    <>
      <main className="drawer-content min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
          <div className="mb-6 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            المنتجات <span className="text-gray-400">({totalItems})</span>
          </h1>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <label className="flex w-full items-center justify-between gap-2 text-sm text-gray-700 sm:w-auto sm:justify-start">
            حجم الصفحة
            <select
          value={pageSize}
          onChange={(e) => setPageSize(Number(e.target.value))}
          className="w-full rounded border bg-white px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:w-auto"
            >
          <option value={10}>10</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
          <option value={1000}>1000</option>
            </select>
          </label>
          <div className="relative w-full sm:w-64">
            <input
          type="text"
          className="w-full rounded border bg-white py-1.5 pl-8 pr-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="بحث عن المنتجات"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
            />
            <FaSearch className="absolute left-2 top-2 text-gray-400" />
          </div>
          <Link
            href="/panel/products/new-product"
            className="inline-flex w-full items-center justify-center rounded bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 sm:w-auto"
          >
            <FaPlus className="mr-2" /> منتج جديد
          </Link>
        </div>
          </div>

          <div className="overflow-x-auto rounded-lg bg-white shadow">
        <table className="min-w-[900px] divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">الصورة</th>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">العنوان</th>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">الفئة</th>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">السعر</th>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">المخزون</th>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">العروض</th>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">الحالة</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {loading ? (
          <tr>
            <td colSpan={7} className="text-center py-8 text-gray-400">
              جاري التحميل...
            </td>
          </tr>
            ) : (
          products.map((item: any, index: any) => (
            <tr
              key={index}
              className="hover:bg-gray-50 cursor-pointer transition"
              onClick={() => {
            window.location.href = "/panel/products/" + item._id;
              }}
            >
              <td className="px-4 py-3 text-xs">
            <img
              className="h-16 w-16 object-cover rounded border"
              src={
                "https://djd1yxrzsg3j5.cloudfront.net/public/" +
                (item.img && item.img.length > 0 ? item.img[0] : `vsh/images/${item.sku}.jpg`)
              }
              onError={(e) => {
                e.currentTarget.src = "../../logo.png";
              }}
              alt="المنتج"
            />
              </td>
              <td className="px-4 py-3 text-xs">
            <div className=" text-gray-900 text-xs">{item.nameAr}</div>
            <div className="text-xs text-gray-500">{item.nameEn}</div>
              </td>
              <td className="px-4 py-3 text-xs">{item.cat?.nameAr || item.cat?.nameEn || ""}</td>
              <td className="px-4 py-3 text-xs">{item.price}</td>
              <td className="px-4 py-3 text-xs">{item.in_stock}</td>
              <td className="px-4 py-3 text-xs">
            <div className="flex flex-wrap gap-1">
              {item.specialoffer && (
                <span className="inline-block px-2 py-0.5 rounded text-[10px] bg-amber-100 text-amber-700">
                  عرض خاص
                </span>
              )}
              {item.bestseller && (
                <span className="inline-block px-2 py-0.5 rounded text-[10px] bg-blue-100 text-blue-700">
                  الأكثر مبيعًا
                </span>
              )}
              {!item.specialoffer && !item.bestseller && (
                <span className="text-xs text-gray-400">-</span>
              )}
            </div>
              </td>
              <td className="px-4 py-3 text-xs">
            <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
              item.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
            }`}>
              {item.isActive ? "فعال" : "غير فعال"}
            </span>
              </td>
            </tr>
          ))
            )}
          </tbody>
        </table>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          السابق
        </button>
        <span className="text-gray-700 text-sm">
          صفحة {currentPage} من {totalPages}
        </span>
        <button
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          التالي
        </button>
          </div>
        </div>
      </main>
    </>
  );
};

export default Page;
