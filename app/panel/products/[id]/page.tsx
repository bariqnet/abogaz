"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { uploadData } from "aws-amplify/storage";
import Swal from "sweetalert2";
import Product from "@/models/product";
import { useParams } from "next/navigation";
import { apiFetch } from "@/app/lib/api";
const Page = () => {
  const { id } = useParams() as { id?: string | string[] };
  const productId = Array.isArray(id) ? id[0] : id;

  const [product, setProduct] = useState<Product>({
    nameEn: "",
    nameAr: "",
    price: "",
    price_show: "show",
    in_stock: "in stock",
    descEn: "",
    descAr: "",
    catId: "",
    img: [],
    isActive: true,
    specialoffer: false,
    bestseller: false,
  });
  const [loading, setLoading] = useState(false);

  const [categoriesList, setCategoriesList] = useState<any[]>([]);

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    console.log("Logo:", file);
    if (file) {
      var FileDateString =
        "images/products/" + Date.now().toString() + "_" + file.name;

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
        setProduct({ ...product, img: [...(product.img ?? []), result.key] });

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

  const deletehandler = async () => {
    if (!productId) {
      return;
    }
    console.log("customer", product);

    Swal.fire({
      title: "هل أنت متأكد؟",
      text: "لن تتمكن من التراجع عن هذا!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "نعم، احذفه!",
      cancelButtonText: "إلغاء",
    }).then(async (result) => {
      if (result.isConfirmed) {
        setLoading(true);
        try {
          const response = await apiFetch(`/product/${productId}`, {
            method: "PUT",
            body: { isActive: false },
          });
          const message =
            typeof response === "string" ? response : (response as any)?.message;
          if (message && !(response as any)?._id) {
            Swal.fire({
              title: "خطأ",
              text: message,
              icon: "error",
              confirmButtonText: "حسناً",
            });
            return;
          }
          Swal.fire({
            title: "تم",
            text: "تم حذف المنتج",
            icon: "success",
            confirmButtonText: "حسناً",
          }).then((result) => {
            if (result.isConfirmed) {
              window.location.href = "/panel/products";
            }
          });
        } catch (error) {
          const message = error instanceof Error ? error.message : "حدث خطأ";
          Swal.fire({
            title: "خطأ",
            text: message,
            icon: "error",
            confirmButtonText: "حسناً",
          });
        } finally {
          setLoading(false);
        }
      }
    });
  };

  const savehandler = async () => {
    if (!productId) {
      return;
    }
    console.log("customer", product);
    const payload = {
      nameEn: product.nameEn?.trim(),
      nameAr: product.nameAr?.trim(),
      price: product.price !== undefined ? String(product.price) : "",
      price_show: product.price_show || "show",
      in_stock: product.in_stock || "in stock",
      catId: product.catId || undefined,
      img: product.img ?? [],
      descEn: product.descEn?.trim(),
      descAr: product.descAr?.trim(),
      isActive: product.isActive ?? true,
      bestseller: !!product.bestseller,
      specialoffer: !!product.specialoffer,
    };
    setLoading(true);
    try {
      const response = await apiFetch(`/product/${productId}`, {
        method: "PUT",
        body: payload,
      });
      const message =
        typeof response === "string" ? response : (response as any)?.message;
      if (message && !(response as any)?._id) {
        Swal.fire({
          title: "خطأ",
          text: message,
          icon: "error",
          confirmButtonText: "حسناً",
        });
        return;
      }
      Swal.fire({
        title: "تم",
        text: "تم حفظ المنتج",
        icon: "success",
        confirmButtonText: "حسناً",
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = "/panel/products";
        }
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "حدث خطأ";
      Swal.fire({
        title: "خطأ",
        text: message,
        icon: "error",
        confirmButtonText: "حسناً",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!productId) return;
    let isMounted = true;
    apiFetch<{ items: Product[] }>(
      `/product?_id=${productId}&page=1&pageSize=1`
    )
      .then((response) => {
        if (!isMounted) return;
        const item = response.items?.[0];
        if (item) {
          setProduct(item);
        }
      })
      .catch((error) => {
        console.error(error);
      });
    return () => {
      isMounted = false;
    };
  }, [productId]);

  useEffect(() => {
    let isMounted = true;
    apiFetch<{ items: any[] }>("/category?page=1&pageSize=200")
      .then((response) => {
        if (!isMounted) return;
        setCategoriesList(response.items ?? []);
      })
      .catch((error) => {
        console.error(error);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <main dir="rtl" className="drawer-content min-h-screen bg-gray-100 p-4 sm:p-6">
        <header className="w-full mx-auto mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm text-gray-500">لوحة التحكم / <Link href="/panel/products" className="text-gray-700">المنتجات</Link> / <span className="font-medium">{product?.nameAr || "تفاصيل المنتج"}</span></div>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <button
              onClick={deletehandler}
              disabled={loading}
              className="w-full rounded border px-3 py-1 text-red-600 sm:w-auto"
            >
              حذف
            </button>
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
                value={product?.nameAr || ""}
                onChange={(e) =>
                  setProduct({ ...product, nameAr: e.target.value })
                }
              />
            </div>
            <div>
              <label className="text-sm text-gray-600">العنوان (إنجليزي)</label>
              <input
                type="text"
                className="mt-2 w-full border rounded px-3 py-2"
                value={product?.nameEn || ""}
                onChange={(e) =>
                  setProduct({ ...product, nameEn: e.target.value })
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm text-gray-600">السعر</label>
              <input
                type="number"
                step="0.01"
                className="mt-2 w-full border rounded px-3 py-2"
                value={product?.price ?? ""}
                onChange={(e) =>
                  setProduct({ ...product, price: e.target.value })
                }
              />
            </div>
            <div>
              <label className="text-sm text-gray-600">إظهار السعر</label>
              <select
                className="mt-2 w-full border rounded px-3 py-2"
                value={product?.price_show || "show"}
                onChange={(e) =>
                  setProduct({ ...product, price_show: e.target.value })
                }
              >
                <option value="show">إظهار</option>
                <option value="hide">إخفاء</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm text-gray-600">حالة المخزون</label>
              <select
                className="mt-2 w-full border rounded px-3 py-2"
                value={product?.in_stock || "in stock"}
                onChange={(e) =>
                  setProduct({ ...product, in_stock: e.target.value })
                }
              >
                <option value="in stock">متوفر</option>
                <option value="out of stock">غير متوفر</option>
              </select>
            </div>
            <label className="flex items-center gap-2 mt-7">
              <input
                type="checkbox"
                checked={product?.isActive ?? true}
                onChange={(e) =>
                  setProduct({ ...product, isActive: e.target.checked })
                }
              />
              <span className="text-sm">فعال</span>
            </label>
          </div>

          <div>
            <label className="text-sm text-gray-600">الفئة</label>
            <select
              className="mt-2 w-full border rounded px-3 py-2"
              value={product?.catId || ""}
              onChange={(e) => setProduct({ ...product, catId: e.target.value })}
            >
              <option value="">بدون</option>
              {categoriesList.map((cat: any) => (
                <option key={cat._id} value={cat._id}>{cat.nameAr || cat.nameEn}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600">الوصف (عربي)</label>
            <textarea
              className="mt-2 w-full border rounded px-3 py-2 min-h-[100px]"
              value={product?.descAr || ""}
              onChange={(e) => setProduct({ ...product, descAr: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">الوصف (إنجليزي)</label>
            <textarea
              className="mt-2 w-full border rounded px-3 py-2 min-h-[100px]"
              value={product?.descEn || ""}
              onChange={(e) => setProduct({ ...product, descEn: e.target.value })}
            />
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={product?.specialoffer || false}
                onChange={(e) => setProduct({ ...product, specialoffer: e.target.checked })}
              />
              <span className="text-sm">عرض خاص</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={product?.bestseller || false}
                onChange={(e) => setProduct({ ...product, bestseller: e.target.checked })}
              />
              <span className="text-sm">الأكثر مبيعًا</span>
            </label>

            <label className="ml-auto inline-flex items-center gap-2">
              <input type="file" className="hidden" onChange={handleImageChange} />
              <button
                onClick={() => document.querySelector<HTMLInputElement>('input[type="file"]')?.click()}
                className="px-3 py-1 bg-blue-600 text-white rounded"
              >
                رفع صورة
              </button>
            </label>
          </div>

          <div>
            <div className="text-sm text-gray-500 mb-2">صور المنتج</div>
            <div className="flex gap-3 flex-wrap">
              {(product.img || []).length > 0 ? (
                (product.img || []).map((img: string, idx: number) => (
                  <div key={idx} className="w-24 h-24 border rounded overflow-hidden relative">
                    <img src={"https://djd1yxrzsg3j5.cloudfront.net/public/" + img} alt={`img-${idx}`} className="w-full h-full object-cover" />
                    <button
                      onClick={() => {
                        const updated = [...(product.img ?? [])];
                        updated.splice(idx, 1);
                        setProduct({ ...product, img: updated });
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
            <Link href="/panel/products" className="px-3 py-1 border rounded text-gray-700">إلغاء</Link>
            <button onClick={savehandler} disabled={loading} className="px-3 py-1 bg-blue-600 text-white rounded">حفظ</button>
          </div>
        </section>
      </main>
    </>
  );
};

export default Page;
