"use client";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaEllipsisV, FaInfoCircle, FaPlus, FaSearch } from "react-icons/fa";
import { format, set } from "date-fns";

const Page = () => {
  const [blogsList, setBlogsList] = useState<any>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);  
  const [totalPages, setTotalPages]= useState(0);  
  const [vendorFilter, setVendorFilter] = useState("all");
  const [totalVendorDetails, setTotalVendorDetails] = useState(0);
  const [totalNoVendorDetails, setTotalNoVendorDetails] = useState(0);
const [limit, setLimit] = useState(10);
const [loading, setLoading] = useState(false);


  useEffect(() => {
    setLoading(true);
    axios
      .post(
        "https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/products/getproducts",{
          "page": currentPage,
          "limit": limit,
          "search": searchTerm,
          // "vendorFilter":vendorFilter
        }
      )
      .then((response) => {
        console.log('products',JSON.parse(response.data.body)); 
        setBlogsList(JSON.parse(response.data.body).results);
        setCurrentPage(JSON.parse(response.data.body).page);
        setTotalItems(JSON.parse(response.data.body).totalCount);
        setTotalPages(JSON.parse(response.data.body).totalPages);
        setTotalVendorDetails(JSON.parse(response.data.body).totalVendorDetails);
        setTotalNoVendorDetails(JSON.parse(response.data.body).totalNonVendorDetails); 
        setLoading(false);
      });
    
    }, [currentPage, searchTerm, vendorFilter,limit]);

  const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    return format(date, "dd.MM.yyyy - H:mm ");
  };

  const filteredList = blogsList.filter((item: any) => {
    const text = searchTerm.toLowerCase();
    return (
      item.nameEn?.toLowerCase().includes(text) ||
      item.nameAr?.toLowerCase().includes(text) ||
      item.category[0]?.nameEn?.toLowerCase().includes(text) ||
      item.subcategories[0]?.nameEn?.toLowerCase().includes(text) ||
      item.thirdsubcategories[0]?.nameEn?.toLowerCase().includes(text) ||
      item.vendorDetails?.vendorName?.toLowerCase().includes
    );
  });

  return (
    <>
      <main className="drawer-content min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-8 py-10">
          <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            المنتجات <span className="text-gray-400">({filteredList.length})</span>
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          <label className="flex items-center text-sm text-gray-700 gap-2">
            حجم الصفحة
            <select
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
          className="border rounded px-2 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
          className="pl-8 pr-3 py-1.5 border rounded bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="بحث عن المنتجات"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FaSearch className="absolute left-2 top-2 text-gray-400" />
          </div>
          <Link
            href="/panel/products/new-product"
            className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
          >
            <FaPlus className="mr-2" /> منتج جديد
          </Link>
        </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 mb-8">
        <div
          className={`p-4 rounded-lg border cursor-pointer transition ${
            vendorFilter === "with" ? "bg-indigo-50 border-indigo-400" : "bg-white"
          }`}
          onClick={() => setVendorFilter(vendorFilter === "with" ? "all" : "with")}
        >
          <div className="text-xs text-gray-500 mb-1">مع بائع</div>
          <div className="text-2xl font-semibold text-indigo-600">{totalVendorDetails}</div>
        </div>
        <div
          className={`p-4 rounded-lg border cursor-pointer transition ${
            vendorFilter === "without" ? "bg-indigo-50 border-indigo-400" : "bg-white"
          }`}
          onClick={() => setVendorFilter(vendorFilter === "without" ? "all" : "without")}
        >
          <div className="text-xs text-gray-500 mb-1">بدون بائع</div>
          <div className="text-2xl font-semibold text-indigo-600">{totalNoVendorDetails}</div>
        </div>
          </div>

          <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">الصورة</th>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">العنوان</th>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">الماركة</th>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">الفئة</th>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">الفئة الفرعية</th>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">الفئة الثالثة</th>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">البائع</th>
            <th className="px-4 py-3 text-xs text-left font-medium text-gray-500">الحالة</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {loading ? (
          <tr>
            <td colSpan={8} className="text-center py-8 text-gray-400">
              جاري التحميل...
            </td>
          </tr>
            ) : (
          filteredList.map((item: any, index: any) => (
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
              <td className="px-4 py-3 text-xs">{item.brands.length === 0 ? "" : item.brands[0].nameAr}</td>
              <td className="px-4 py-3 text-xs">{item.category.length === 0 ? "" : item.category[0].nameAr}</td>
              <td className="px-4 py-3 text-xs">{item.subcategories.length === 0 ? "" : item.subcategories[0].nameAr}</td>
              <td className="px-4 py-3 text-xs">{item.thirdsubcategories.length === 0 ? "" : item.thirdsubcategories[0].nameAr}</td>
              <td className="px-4 py-3 text-xs">{item.vendorDetails && item.vendorDetails.vendorName}</td>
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

          <div className="flex justify-center items-center mt-8 space-x-4">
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
