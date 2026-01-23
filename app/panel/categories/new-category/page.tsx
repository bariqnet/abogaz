"use client";
import Link from "next/link";
import React, { useState } from "react";
import { uploadData } from "aws-amplify/storage";
import Swal from "sweetalert2";
import { apiFetch } from "@/app/lib/api";
const Page = () => {
  const [category, setCategory] = useState<any>({
    nameAr: "",
    nameEn: "",
    img: [],
    hoverImg: [],
    isActive: true,
  });
  const [loading, setLoading] = useState(false);

  const handleHoverImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

  
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    console.log("Logo:", file);
    if (file) {
      var FileDateString = "images/categories" + Date.now().toString() + "_" + file.name;

      try {
        const result = await uploadData({
          key: FileDateString,

          data: file,

          options: {
            accessLevel: "guest", // defaults to `guest` but can be 'private' | 'protected' | 'guest'

            //   onProgress // Optional progress callback.
          },
        }).result;

        console.log("Succeeded: ", result);
        setCategory({
          ...category,
          hoverImg: [...(category.hoverImg ?? []), result.key],
        });

        setLoading(false);
      } catch (error) {
        console.log("Error : ", error);
        setLoading(false);
      }
    } else {
      console.log("Failed uploading");
      setLoading(false);
    }
  };


  
  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    console.log("Logo:", file);
    if (file) {
      var FileDateString = "images/categories" + Date.now().toString() + "_" + file.name;

      try {
        const result = await uploadData({
          key: FileDateString,

          data: file,

          options: {
            accessLevel: "guest", // defaults to `guest` but can be 'private' | 'protected' | 'guest'

            //   onProgress // Optional progress callback.
          },
        }).result;

        console.log("Succeeded: ", result);
        setCategory({
          ...category,
          img: [...(category.img ?? []), result.key],
        });

        setLoading(false);
      } catch (error) {
        console.log("Error : ", error);
        setLoading(false);
      }
    } else {
      console.log("Failed uploading");
      setLoading(false);
    }
  };



  const savehandler = async () => {
    console.log("customer", category);
    setLoading(true);
    try {
      const payload = {
        nameAr: category.nameAr?.trim(),
        nameEn: category.nameEn?.trim(),
        img: category.img ?? [],
        hoverImg: category.hoverImg ?? [],
        isActive: category.isActive ?? true,
      };
      const response = await apiFetch("/category", {
        method: "POST",
        body: payload,
      });
      const message =
        typeof response === "string" ? response : (response as any)?.message;
      if (message && !(response as any)?._id) {
        Swal.fire({
          title: "Error",
          text: message,
          icon: "error",
          confirmButtonText: "Ok",
        });
        return;
      }
      Swal.fire({
        title: "Success",
        text: "Item created successfully",
        icon: "success",
        confirmButtonText: "Ok",
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = "/panel/categories";
        }
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "An error occured";
      Swal.fire({
        title: "Error",
        text: message,
        icon: "error",
        confirmButtonText: "Ok",
      });
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <>
      <main dir="rtl" className="drawer-content min-h-screen bg-gray-100 p-4 sm:p-6">
        <header className="w-full mx-auto mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm text-gray-500">
              لوحة التحكم /{" "}
              <Link href="/panel/categories" className="text-gray-700">
                الفئات
              </Link>{" "}
              / <span className="font-medium">فئة جديدة</span>
            </div>
          </div>
          <div className="flex w-full gap-2 sm:w-auto">
            <button
              onClick={savehandler}
              disabled={loading}
              className="w-full rounded bg-blue-600 px-3 py-1 text-white sm:w-auto"
            >
              حفظ
            </button>
          </div>
        </header>

        <section className="w-full mx-auto bg-white rounded shadow p-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm text-gray-600">العنوان (عربي)</label>
              <input
                type="text"
                className="mt-2 w-full border rounded px-3 py-2"
                value={category?.nameAr || ""}
                onChange={(e) =>
                  setCategory({ ...category, nameAr: e.target.value })
                }
              />
            </div>
            <div>
              <label className="text-sm text-gray-600">العنوان (إنجليزي)</label>
              <input
                type="text"
                className="mt-2 w-full border rounded px-3 py-2"
                value={category?.nameEn || ""}
                onChange={(e) =>
                  setCategory({ ...category, nameEn: e.target.value })
                }
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={category?.isActive ?? true}
                onChange={(e) =>
                  setCategory({ ...category, isActive: e.target.checked })
                }
              />
              <span className="text-sm">فعال</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              id="category-image-input"
              type="file"
              className="hidden"
              onChange={handleImageChange}
            />
            <button
              onClick={() =>
                document.getElementById("category-image-input")?.click()
              }
              disabled={loading}
              className="px-3 py-1 bg-blue-600 text-white rounded"
            >
              رفع صورة الفئة
            </button>
            <input
              id="category-hover-image-input"
              type="file"
              className="hidden"
              onChange={handleHoverImageChange}
            />
            <button
              onClick={() =>
                document.getElementById("category-hover-image-input")?.click()
              }
              disabled={loading}
              className="px-3 py-1 bg-blue-600 text-white rounded"
            >
              رفع صورة التحويم
            </button>
          </div>

          <div>
            <div className="text-sm text-gray-500 mb-2">صور الفئة</div>
            <div className="flex gap-3 flex-wrap">
              {(category.img || []).length > 0 ? (
                (category.img || []).map((img: string, idx: number) => (
                  <div
                    key={idx}
                    className="w-24 h-24 border rounded overflow-hidden relative"
                  >
                    <img
                      src={
                        "https://djd1yxrzsg3j5.cloudfront.net/public/" + img
                      }
                      alt={`category-img-${idx}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => {
                        const updated = [...(category.img ?? [])];
                        updated.splice(idx, 1);
                        setCategory({ ...category, img: updated });
                      }}
                      className="absolute top-1 left-1 text-xs bg-white/80 px-1 rounded text-red-600"
                    >
                      حذف
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-xs text-gray-400">لا توجد صور</div>
              )}
            </div>
          </div>

          <div>
            <div className="text-sm text-gray-500 mb-2">صور التحويم</div>
            <div className="flex gap-3 flex-wrap">
              {(category.hoverImg || []).length > 0 ? (
                (category.hoverImg || []).map((img: string, idx: number) => (
                  <div
                    key={idx}
                    className="w-24 h-24 border rounded overflow-hidden relative"
                  >
                    <img
                      src={
                        "https://djd1yxrzsg3j5.cloudfront.net/public/" + img
                      }
                      alt={`category-hover-${idx}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => {
                        const updated = [...(category.hoverImg ?? [])];
                        updated.splice(idx, 1);
                        setCategory({ ...category, hoverImg: updated });
                      }}
                      className="absolute top-1 left-1 text-xs bg-white/80 px-1 rounded text-red-600"
                    >
                      حذف
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-xs text-gray-400">لا توجد صور</div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Link
              href="/panel/categories"
              className="px-3 py-1 border rounded text-gray-700"
            >
              إلغاء
            </Link>
            <button
              onClick={savehandler}
              disabled={loading}
              className="px-3 py-1 bg-blue-600 text-white rounded"
            >
              حفظ
            </button>
          </div>
        </section>
      </main>
    </>
  );
};

export default Page;
