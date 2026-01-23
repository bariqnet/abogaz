"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import Swal from "sweetalert2";
import { apiFetch, getStoredToken } from "@/app/lib/api";

const Page = () => {
  const { id } = useParams() as { id?: string | string[] };
  const orderId = Array.isArray(id) ? id[0] : id;
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [status, setStatus] = useState("pending");
  const [vendors, setVendors] = useState<any[]>([]);
  const [vendorsLoading, setVendorsLoading] = useState(false);
  const [assigningVendor, setAssigningVendor] = useState(false);
  const [productMap, setProductMap] = useState<Record<string, any>>({});
  const [productsLoading, setProductsLoading] = useState(false);

  const IMAGE_BASE_URL = "https://djd1yxrzsg3j5.cloudfront.net/public/";

  const formatDate = (dateString?: string) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return format(date, "dd.MM.yyyy - H:mm a");
  };

  const getVendorLabel = (vendor?: any) => {
    return (
      vendor?.fullName ||
      vendor?.phoneNumber ||
      vendor?.email ||
      vendor?._id ||
      "-"
    );
  };

  const getImageUrl = (value?: string) => {
    if (!value) return "";
    if (value.startsWith("http")) return value;
    return `${IMAGE_BASE_URL}${value}`;
  };

  const getItemProductId = (item: any) => {
    if (!item?.productId) return "";
    if (typeof item.productId === "string") return item.productId;
    return item.productId?._id || "";
  };

  const getItemProduct = (item: any) => {
    if (item.product) return item.product;
    if (item.productDetails) return item.productDetails;
    const productId = getItemProductId(item);
    if (productId && productMap[productId]) return productMap[productId];
    return null;
  };

  const getItemName = (item: any) => {
    const product = getItemProduct(item);
    return (
      product?.nameAr ||
      product?.nameEn ||
      product?.name ||
      product?.title ||
      item.productName ||
      item.name ||
      getItemProductId(item) ||
      "-"
    );
  };

  const getItemSku = (item: any) => {
    const product = getItemProduct(item);
    return (
      product?.sku ||
      item.sku ||
      getItemProductId(item) ||
      "-"
    );
  };

  const getItemDescription = (item: any) => {
    const product = getItemProduct(item);
    return (
      product?.descAr ||
      product?.descEn ||
      product?.description ||
      product?.details ||
      ""
    );
  };

  const getItemImage = (item: any) => {
    const product = getItemProduct(item);
    return (
      product?.img?.[0] ||
      ""
    );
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

  useEffect(() => {
    const token = getStoredToken();
    if (!token) return;
    setVendorsLoading(true);
    apiFetch<{ items: any[] }>(
      "/users?role=vendor&isB2bConfirmd=true&isActive=true&page=1&pageSize=200",
      { token }
    )
      .then((response) => {
        setVendors(response.items ?? []);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setVendorsLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!order?.items?.length) return;
    const token = getStoredToken();
    if (!token) return;
    const missingProductIds = order.items
      .map((item: any) => getItemProductId(item))
      .filter(
        (productId: string | undefined) =>
          productId &&
          !productMap[productId] &&
          !order.items.find(
            (item: any) =>
              getItemProductId(item) === productId && (item.product || item.productDetails)
          )
      ) as string[];
    const uniqueIds = Array.from(new Set(missingProductIds));
    if (uniqueIds.length === 0) return;
    let isActive = true;
    setProductsLoading(true);
    Promise.all(
      uniqueIds.map((productId) =>
        apiFetch<{ items: any[] }>(`/product?_id=${productId}&page=1&pageSize=1`, {
          token,
        })
          .then((response) => ({ productId, product: response.items?.[0] }))
          .catch((error) => {
            console.error(error);
            return { productId, product: null };
          })
      )
    )
      .then((results) => {
        if (!isActive) return;
        setProductMap((prev) => {
          const next = { ...prev };
          results.forEach(({ productId, product }) => {
            if (productId && product) {
              next[productId] = product;
            }
          });
          return next;
        });
      })
      .finally(() => {
        if (isActive) {
          setProductsLoading(false);
        }
      });
    return () => {
      isActive = false;
    };
  }, [order, productMap]);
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

  const assignVendor = async (vendorId: string) => {
    if (!orderId || !order) return;
    const currentVendorId = order.vendorId || order.vendor?._id || "";
    if (currentVendorId === vendorId) return;
    setAssigningVendor(true);
    try {
      const token = getStoredToken();
      const response = await apiFetch(`/order/${orderId}`, {
        method: "PUT",
        body: { vendorId: vendorId || null },
        token,
      });
      const message =
        typeof response === "string" ? response : (response as any)?.message;
      if (message && !(response as any)?._id) {
        Swal.fire("خطأ", message, "error");
        return;
      }
      const selectedVendor = vendors.find((vendor) => vendor._id === vendorId);
      setOrder((prev: any) =>
        prev
          ? {
              ...prev,
              vendorId: vendorId || null,
              vendor: vendorId ? selectedVendor ?? prev.vendor : null,
            }
          : prev
      );
      Swal.fire("تم", "تم تحديث المورد", "success");
    } catch (error) {
      const message = error instanceof Error ? error.message : "حدث خطأ";
      Swal.fire("خطأ", message, "error");
    } finally {
      setAssigningVendor(false);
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

  const orderVendorId = order.vendorId || order.vendor?._id || "";
  const listedVendor = vendors.find((vendor) => vendor._id === orderVendorId);
  const currentVendorLabel = getVendorLabel(listedVendor || order.vendor);
  const showCurrentVendorOption = orderVendorId && !listedVendor;

  return (
    <main className="drawer-content min-h-screen bg-gray-50" dir="rtl">
      <div className="max-w-6xl mx-auto px-8 py-10 space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">تفاصيل الطلب</h1>
            <p className="text-sm text-gray-500">رقم الطلب: {order._id}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <select
              className="border rounded px-3 py-2 bg-white"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="pending">pending</option>
              <option value="accepted">accepted</option>
              <option value="delivered">delivered</option>
            </select>
            <select
              className="border rounded px-3 py-2 bg-white min-w-[200px]"
              value={orderVendorId}
              disabled={vendorsLoading || assigningVendor}
              onChange={(event) => assignVendor(event.target.value)}
            >
              <option value="">
                {vendorsLoading ? "جاري تحميل الموردين..." : "بدون مورد"}
              </option>
              {showCurrentVendorOption && (
                <option value={orderVendorId}>{currentVendorLabel}</option>
              )}
              {vendors.map((vendor) => (
                <option key={vendor._id} value={vendor._id}>
                  {getVendorLabel(vendor)}
                </option>
              ))}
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
            <div className="text-xs text-gray-500 mb-1">المورد</div>
            <div className="font-medium">{currentVendorLabel}</div>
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
          <h2 className="text-lg font-semibold mb-4">
            العناصر
            {productsLoading && (
              <span className="text-xs text-gray-400 mr-2">جاري تحميل بيانات المنتجات...</span>
            )}
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-right">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-xs font-medium text-gray-500">المنتج</th>
                  <th className="px-4 py-2 text-xs font-medium text-gray-500">SKU</th>
                  <th className="px-4 py-2 text-xs font-medium text-gray-500">الكمية</th>
                  <th className="px-4 py-2 text-xs font-medium text-gray-500">سعر الوحدة</th>
                  <th className="px-4 py-2 text-xs font-medium text-gray-500">الإجمالي</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(order.items || []).map((item: any, index: number) => (
                  <tr key={index}>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden flex items-center justify-center">
                          {getItemImage(item) ? (
                            <img
                              src={getImageUrl(getItemImage(item))}
                              alt={getItemName(item)}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-[10px] text-gray-400">بدون صورة</span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-gray-900 truncate">
                            {getItemName(item)}
                          </div>
                          {getItemDescription(item) && (
                            <div className="text-xs text-gray-500 truncate">
                              {getItemDescription(item)}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-700">{getItemSku(item)}</td>
                    <td className="px-4 py-2 text-sm text-gray-700">{item.count}</td>
                    <td className="px-4 py-2 text-sm text-gray-700">
                      {item.price ?? getItemProduct(item)?.price}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-700">{item.totalPrice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Page;
