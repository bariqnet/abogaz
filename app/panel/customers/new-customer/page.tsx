"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FaRegUser, FaPhone, FaRegEnvelope, FaMapPin } from "react-icons/fa";
import Swal from "sweetalert2";
import User from "@/models/User";
import { apiFetch, getStoredToken } from "@/app/lib/api";

 
const Page = () => {
  const [customer, setCustomer] = useState<User>({});
  const [loading, setLoading] = useState(false);

  const saveHandler = async () => {
    setLoading(true);
    try {
      console.log("Saving customer:", customer);
      const token = getStoredToken();
      const payload = {
        fullName: customer.fullName,
        email: customer.email,
        phoneNumber: (customer as any).phoneNumber ?? customer.phone,
        role: "user",
        addressList:
          customer.city || customer.address
            ? [
                {
                  name: customer.fullName,
                  city: customer.city,
                  address: customer.address,
                  tel: (customer as any).phoneNumber ?? customer.phone,
                },
              ]
            : undefined,
      };
      const response = await apiFetch("/users", {
        method: "POST",
        body: payload,
        token,
      });
      const message =
        typeof response === "string" ? response : (response as any)?.message;
      if (message && !(response as any)?._id) {
        Swal.fire("Error", message, "error");
        return;
      }
      Swal.fire("Success", "Customer created", "success").then(() => {
        window.location.href = "/panel/customers";
      });
    } catch (error) {
      console.error("Error creating customer:", error); 

      Swal.fire("Error", "An error occurred", "error");
    }
    setLoading(false);
  };

  return (
    <main className="drawer-content min-h-screen flex items-center justify-center bg-[#f6f7fb] px-4 py-6 sm:px-6" dir="rtl">
      <div className="w-full max-w-7xl rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-md sm:p-10">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-semibold flex items-center gap-2 text-[#1a1a1a]">
        <FaRegUser className="text-[#7c3aed]" /> عميل جديد
        </h2>
        <Link href="/panel/customers" className="text-[#7c3aed] hover:underline font-medium">
        رجوع
        </Link>
      </div>
      <form
        className="space-y-8"
        onSubmit={e => {
        e.preventDefault();
        saveHandler();
        }}
      >
        <div className="grid grid-cols-1 gap-8">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-[#6b7280] flex items-center gap-1">
          <FaRegUser /> الاسم
          </label>
            {/* الاسم */}
            <input
            type="text"
            placeholder="اسم العميل"
            className="rounded-lg border border-[#e5e7eb] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#7c3aed] transition"
            value={customer.fullName || ""}
            onChange={e =>
              setCustomer(prev => ({ ...(prev ), fullName: e.target.value } as User))
            }
            required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-[#6b7280] flex items-center gap-1">
            <FaMapPin /> المدينة
            </label>
            <select
            className="rounded-lg border border-[#e5e7eb] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#7c3aed] transition"
            value={customer.city || ""}
            onChange={e =>
              setCustomer(prev => ({ ...(prev ), city: e.target.value } as User))
            }
            required
            >
            <option value="">اختر المدينة</option>
            <option value="بغداد">بغداد</option>
            <option value="البصرة">البصرة</option>
            <option value="الموصل">الموصل</option>
            <option value="أربيل">أربيل</option>
            <option value="النجف">النجف</option>
            <option value="كربلاء">كربلاء</option>
            <option value="السليمانية">السليمانية</option>
            <option value="الرمادي">الرمادي</option>
            <option value="الديوانية">الديوانية</option>
            <option value="الكوت">الكوت</option>
            <option value="الحلة">الحلة</option>
            <option value="ميسان">ميسان</option>
            <option value="دهوك">دهوك</option>
            <option value="تكريت">تكريت</option>
            <option value="سامراء">سامراء</option>
            <option value="بعقوبة">بعقوبة</option>
            <option value="الناصرية">الناصرية</option>
            <option value="العمارة">العمارة</option>
            <option value="الحويجة">الحويجة</option>
            <option value="تلعفر">تلعفر</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-[#6b7280] flex items-center gap-1">
          <FaRegEnvelope /> البريد الإلكتروني
          </label>
          <input
          type="email"
          placeholder="البريد الإلكتروني"
          className="rounded-lg border border-[#e5e7eb] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#7c3aed] transition"
          value={customer.email || ""}
          onChange={e => setCustomer({ ...customer, email: e.target.value })}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-[#6b7280] flex items-center gap-1">
          <FaPhone /> رقم الهاتف
          </label>
          <input
          type="text"
          placeholder="رقم الهاتف"
          className="rounded-lg border border-[#e5e7eb] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#7c3aed] transition"
          value={(customer as any).phoneNumber || customer.phone || ""}
          onChange={e => setCustomer({ ...customer, phoneNumber: e.target.value } as User)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-[#6b7280] flex items-center gap-1">
          <FaMapPin /> العنوان
          </label>
          <input
          type="text"
          placeholder="العنوان"
          className="rounded-lg border border-[#e5e7eb] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#7c3aed] transition"
          value={customer.address || ""}
          onChange={e => setCustomer({ ...customer, address: e.target.value })}
          />
        </div>
        </div>
        <div className="flex justify-end gap-4 pt-8">
        <Link
          href="/panel/customers"
          className="px-6 py-2 rounded-lg border border-[#7c3aed] text-[#7c3aed] bg-white hover:bg-[#f3f0ff] font-semibold transition min-w-[120px] text-center"
        >
          إلغاء
        </Link>
        <button
          type="submit"
          className="px-6 py-2 rounded-lg bg-[#7c3aed] text-white font-semibold hover:bg-[#5b21b6] transition min-w-[120px]"
          disabled={loading}
        >
          {loading ? "جاري الحفظ..." : "حفظ"}
        </button>
        </div>
      </form>
      </div>
    </main>
  );
};

export default Page;
