"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaRegUser } from "react-icons/fa";
import { uploadData } from "aws-amplify/storage";
import Swal from "sweetalert2";
import { useParams } from "next/navigation";
import { apiFetch } from "@/app/lib/api";

const Page = () => {
  const { id } = useParams() as { id?: string | string[] };
  const categoryId = Array.isArray(id) ? id[0] : id;

  const [category, setCategory] = useState<any>({
    nameAr: "",
    nameEn: "",
    img: [],
    hoverImg: [],
    isActive: true,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!categoryId) return;
    let isMounted = true;
    apiFetch<{ items: any[] }>(`/category?_id=${categoryId}&page=1&pageSize=1`)
      .then((response) => {
        if (!isMounted) return;
        const item = response.items?.[0];
        if (item) {
          setCategory({
            nameAr: item.nameAr ?? "",
            nameEn: item.nameEn ?? "",
            img: item.img ?? [],
            hoverImg: item.hoverImg ?? [],
            isActive: item.isActive ?? true,
          });
        }
      })
      .catch((error) => {
        console.error(error);
      });
    return () => {
      isMounted = false;
    };
  }, [categoryId]);

  const handleHoverImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    if (file) {
      const fileKey = `images/categories/${Date.now().toString()}_${file.name}`;
      try {
        const result = await uploadData({
          key: fileKey,
          data: file,
          options: { accessLevel: "guest" },
        }).result;
        setCategory({ ...category, hoverImg: [result.key] });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
      return;
    }
    setLoading(false);
  };

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    if (file) {
      const fileKey = `images/categories/${Date.now().toString()}_${file.name}`;
      try {
        const result = await uploadData({
          key: fileKey,
          data: file,
          options: { accessLevel: "guest" },
        }).result;
        setCategory({ ...category, img: [result.key] });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
      return;
    }
    setLoading(false);
  };

  const savehandler = async () => {
    if (!categoryId) return;
    setLoading(true);
    try {
      const payload = {
        nameAr: category.nameAr?.trim(),
        nameEn: category.nameEn?.trim(),
        img: category.img ?? [],
        hoverImg: category.hoverImg ?? [],
        isActive: category.isActive ?? true,
      };
      const response = await apiFetch(`/category/${categoryId}`, {
        method: "PUT",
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
        text: "Item updated successfully",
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

  const deletehandler = async () => {
    if (!categoryId) return;
    Swal.fire({
      title: "هل أنت متأكد؟",
      text: "لن تتمكن من التراجع عن هذا!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "نعم، احذفها!",
      cancelButtonText: "لا، إلغاء!",
    }).then(async (result) => {
      if (!result.isConfirmed) return;
      setLoading(true);
      try {
        const response = await apiFetch(`/category/${categoryId}`, {
          method: "PUT",
          body: { isActive: false },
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
          text: "Item deleted successfully",
          icon: "success",
          confirmButtonText: "Ok",
        }).then(() => {
          window.location.href = "/panel/categories";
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
    });
  };

  return (
    <>
      <main className="drawer-content" dir="rtl">
        <div className="flex flex-col w-full px-4 py-6 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between my-6 sm:my-10">
            <div>
              <h2 className="card-title">
                <a className="link-hover link text-4xl">تفاصيل الفئة</a>
              </h2>
            </div>
          </div>
          <div className="flex flex-col space-y-10">
            <div>
              <div className="sm:card-body flex-col">
                <div className="flex space-y-10 flex-col w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex-col w-full space-y-2">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                        العنوان (عربي)
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={category?.nameAr || ""}
                        onChange={(e) =>
                          setCategory({ ...category, nameAr: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex-col w-full space-y-2">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                        العنوان (إنجليزي)
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={category?.nameEn || ""}
                        onChange={(e) =>
                          setCategory({ ...category, nameEn: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex items-center gap-2 mt-2">
                      <input
                        type="checkbox"
                        checked={category?.isActive ?? true}
                        onChange={(e) =>
                          setCategory({ ...category, isActive: e.target.checked })
                        }
                      />
                      <span>فعال</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex-col w-full space-y-2">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                        الصورة الرئيسية
                      </h2>
                      <input
                        type="file"
                        disabled={loading}
                        className="input input-bordered w-full max-w-lg"
                        onChange={handleImageChange}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex-col w-full space-y-2">
                      <h2 className="card-title text-lg font-normal">
                        صورة التحويم
                      </h2>
                      <input
                        type="file"
                        disabled={loading}
                        className="input input-bordered w-full max-w-lg"
                        onChange={handleHoverImageChange}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-end space-y-5 sm:space-y-0 sm:space-x-5">
              <Link
                href="/panel/categories"
                className="btn btn-outline w-full sm:btn-wide"
              >
                إلغاء
              </Link>
              <button
                onClick={deletehandler}
                className="btn btn-outline w-full sm:btn-wide"
                disabled={loading}
              >
                حذف
              </button>
              <button
                onClick={savehandler}
                className="btn btn-primary w-full sm:btn-wide"
                disabled={loading}
              >
                حفظ
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Page;
