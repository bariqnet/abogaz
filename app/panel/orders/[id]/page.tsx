"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { format } from "date-fns";
import Swal from "sweetalert2";
import { apiFetch, getStoredToken } from "@/app/lib/api";
import {
  ArrowRight,
  User,
  MapPin,
  Phone,
  Truck,
  CreditCard,
  Calendar,
  Hash,
  Package,
  Clock,
  CheckCircle,
  Loader2,
  BadgeDollarSign,
  ClipboardList,
  Building2,
  FileText,
  Copy,
  ChevronDown,
  Save,
} from "lucide-react";

/* ── Status helpers ── */
const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  pending:   { label: "قيد الانتظار", color: "text-amber-700",   bg: "bg-amber-50 border-amber-200",   icon: Clock },
  accepted:  { label: "تمت الموافقة", color: "text-blue-700",    bg: "bg-blue-50 border-blue-200",     icon: CheckCircle },
  delivered: { label: "تم التوصيل",   color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-200", icon: CheckCircle },
};

const STATUS_ORDER = ["pending", "accepted", "delivered"];

const PAYMENT_LABELS: Record<string, string> = {
  cod: "الدفع عند الاستلام",
  cash: "نقدي",
  card: "بطاقة",
  credit_card: "بطاقة ائتمان",
  online: "دفع إلكتروني",
  wallet: "محفظة",
  transfer: "تحويل بنكي",
};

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
  const [copied, setCopied] = useState(false);

  const IMAGE_BASE_URL = "https://djd1yxrzsg3j5.cloudfront.net/public/";

  const formatDate = (dateString?: string) => {
    if (!dateString) return "-";
    return format(new Date(dateString), "dd.MM.yyyy - h:mm a");
  };

  const getVendorLabel = (vendor?: any) =>
    vendor?.fullName || vendor?.phoneNumber || vendor?.email || vendor?._id || "-";

  const getImageUrl = (value?: string) => {
    if (!value) return "";
    return value.startsWith("http") ? value : `${IMAGE_BASE_URL}${value}`;
  };

  const getItemProductId = (item: any) => {
    if (!item?.productId) return "";
    return typeof item.productId === "string" ? item.productId : item.productId?._id || "";
  };

  const getItemProduct = (item: any) => {
    if (item.product) return item.product;
    if (item.productDetails) return item.productDetails;
    const productId = getItemProductId(item);
    return productId && productMap[productId] ? productMap[productId] : null;
  };

  const getItemName = (item: any) => {
    const p = getItemProduct(item);
    return p?.nameAr || p?.nameEn || p?.name || p?.title || item.productName || item.name || getItemProductId(item) || "-";
  };

  const getItemSku = (item: any) => {
    const p = getItemProduct(item);
    return p?.sku || item.sku || getItemProductId(item) || "-";
  };

  const getItemImage = (item: any) => {
    const p = getItemProduct(item);
    if (p?.img && p.img.length > 0) return p.img[0];
    const sku = p?.sku || item.sku;
    if (sku) return `vsh/images/${sku}.jpg`;
    return "";
  };

  const copyOrderId = () => {
    const text = String(order?.orderNumber ?? orderId ?? "");
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  /* ── Data fetching ── */
  useEffect(() => {
    if (!orderId) return;
    const token = getStoredToken();
    setLoading(true);
    apiFetch<{ items: any[] }>(`/order?_id=${orderId}&page=1&pageSize=1`, { token })
      .then((response) => {
        const item = response.items?.[0];
        if (item) {
          setOrder(item);
          setStatus(item.status || "pending");
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [orderId]);

  useEffect(() => {
    const token = getStoredToken();
    if (!token) return;
    setVendorsLoading(true);
    apiFetch<{ items: any[] }>(
      "/users?role=vendor&isB2bConfirmd=true&isActive=true&page=1&pageSize=200",
      { token }
    )
      .then((response) => setVendors(response.items ?? []))
      .catch(console.error)
      .finally(() => setVendorsLoading(false));
  }, []);

  useEffect(() => {
    if (!order?.items?.length) return;
    const token = getStoredToken();
    if (!token) return;
    const missingIds = order.items
      .map((item: any) => getItemProductId(item))
      .filter(
        (pid: string) =>
          pid &&
          !productMap[pid] &&
          !order.items.find(
            (i: any) => getItemProductId(i) === pid && (i.product || i.productDetails)
          )
      ) as string[];
    const uniqueIds = Array.from(new Set(missingIds));
    if (!uniqueIds.length) return;
    let active = true;
    setProductsLoading(true);
    Promise.all(
      uniqueIds.map((pid) =>
        apiFetch<{ items: any[] }>(`/product?_id=${pid}&page=1&pageSize=1`, { token })
          .then((r) => ({ pid, product: r.items?.[0] }))
          .catch(() => ({ pid, product: null }))
      )
    )
      .then((results) => {
        if (!active) return;
        setProductMap((prev) => {
          const next = { ...prev };
          results.forEach(({ pid, product }) => {
            if (pid && product) next[pid] = product;
          });
          return next;
        });
      })
      .finally(() => active && setProductsLoading(false));
    return () => { active = false; };
  }, [order, productMap]);

  /* ── Actions ── */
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
      const msg = typeof response === "string" ? response : (response as any)?.message;
      if (msg && !(response as any)?._id) {
        Swal.fire("خطأ", msg, "error");
        return;
      }
      Swal.fire("تم", "تم تحديث الحالة", "success");
      setOrder((prev: any) => ({ ...prev, status }));
    } catch (error) {
      Swal.fire("خطأ", error instanceof Error ? error.message : "حدث خطأ", "error");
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
      const msg = typeof response === "string" ? response : (response as any)?.message;
      if (msg && !(response as any)?._id) {
        Swal.fire("خطأ", msg, "error");
        return;
      }
      const selectedVendor = vendors.find((v) => v._id === vendorId);
      setOrder((prev: any) =>
        prev
          ? { ...prev, vendorId: vendorId || null, vendor: vendorId ? selectedVendor ?? prev.vendor : null }
          : prev
      );
      Swal.fire("تم", "تم تحديث المورد", "success");
    } catch (error) {
      Swal.fire("خطأ", error instanceof Error ? error.message : "حدث خطأ", "error");
    } finally {
      setAssigningVendor(false);
    }
  };

  /* ── Loading state ── */
  if (loading || !order) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
        <div className="text-center space-y-3">
          <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto" />
          <p className="text-sm text-gray-500">جاري تحميل الطلب...</p>
        </div>
      </main>
    );
  }

  const statusCfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
  const StatusIcon = statusCfg.icon;
  const orderVendorId = order.vendorId || order.vendor?._id || "";
  const listedVendor = vendors.find((v) => v._id === orderVendorId);
  const currentVendorLabel = getVendorLabel(listedVendor || order.vendor);
  const showCurrentVendorOption = orderVendorId && !listedVendor;

  const itemsCount = (order.items || []).reduce((sum: number, i: any) => sum + (i.count || 0), 0);

  return (
    <main className="min-h-screen bg-gray-50/80" dir="rtl">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">

        {/* ── Top bar ── */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/panel/orders"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 transition hover:bg-gray-50 hover:text-gray-700"
            >
              <ArrowRight size={18} />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">تفاصيل الطلب</h1>
              <button
                onClick={copyOrderId}
                className="mt-0.5 flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-600 transition-colors"
              >
                <Hash size={12} />
                <span className="font-mono">رقم الطلب: {order.orderNumber ?? "-"}</span>
                <Copy size={11} />
                {copied && <span className="text-emerald-600 font-medium">تم النسخ</span>}
              </button>
            </div>
          </div>

          {/* Status badge */}
          <div className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${statusCfg.bg} ${statusCfg.color}`}>
            <StatusIcon size={16} />
            {statusCfg.label}
          </div>
        </div>

        {/* ── Status progress bar ── */}
        {order.status !== "canceled" && (
          <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-6">
            <div className="flex items-center justify-between">
              {STATUS_ORDER.map((s, i) => {
                const cfg = STATUS_CONFIG[s];
                const Icon = cfg.icon;
                const currentIdx = STATUS_ORDER.indexOf(order.status);
                const isCompleted = i <= currentIdx;
                const isCurrent = i === currentIdx;
                return (
                  <React.Fragment key={s}>
                    <div className="flex flex-col items-center gap-1.5">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all sm:h-10 sm:w-10 ${
                          isCurrent
                            ? `${cfg.bg} ${cfg.color} border-current shadow-sm`
                            : isCompleted
                            ? "border-emerald-400 bg-emerald-50 text-emerald-600"
                            : "border-gray-200 bg-gray-50 text-gray-300"
                        }`}
                      >
                        <Icon size={16} />
                      </div>
                      <span
                        className={`hidden text-[10px] font-medium sm:block ${
                          isCurrent ? cfg.color : isCompleted ? "text-emerald-600" : "text-gray-400"
                        }`}
                      >
                        {cfg.label}
                      </span>
                    </div>
                    {i < STATUS_ORDER.length - 1 && (
                      <div
                        className={`mx-1 h-0.5 flex-1 rounded-full transition-colors ${
                          i < currentIdx ? "bg-emerald-400" : "bg-gray-200"
                        }`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Info cards grid ── */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Customer */}
          <Link
            href={order.user?._id ? `/panel/customers/${order.user._id}` : "#"}
            className="group rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-primary/30 hover:shadow-md"
          >
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              <User size={14} />
              معلومات العميل
            </div>
            <p className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{order.user?.fullName || "-"}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
              <Phone size={11} />
              {order.user?.phoneNumber || order.address?.tel || "-"}
            </p>
            {order.user?.email && (
              <p className="mt-0.5 text-xs text-gray-500">{order.user.email}</p>
            )}
          </Link>

          {/* Vendor */}
          <Link
            href={orderVendorId ? `/panel/customers/${orderVendorId}` : "#"}
            className="group rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-primary/30 hover:shadow-md"
          >
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              <Building2 size={14} />
              المورد
            </div>
            <p className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{currentVendorLabel}</p>
            {listedVendor?.phoneNumber && (
              <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                <Phone size={11} />
                {listedVendor.phoneNumber}
              </p>
            )}
          </Link>

          {/* Payment */}
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              <CreditCard size={14} />
              الدفع
            </div>
            <p className="text-sm font-semibold text-gray-900">{PAYMENT_LABELS[order.paymentType] || order.paymentType || "غير محدد"}</p>
            <p className="mt-1 text-xs text-gray-500">
              العملة: {order.currency || "IQD"}
            </p>
          </div>

          {/* Date */}
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              <Calendar size={14} />
              التاريخ
            </div>
            <p className="text-sm font-semibold text-gray-900">{formatDate(order.createdAt)}</p>
            {order.updatedAt && order.updatedAt !== order.createdAt && (
              <p className="mt-1 text-xs text-gray-500">
                آخر تحديث: {formatDate(order.updatedAt)}
              </p>
            )}
          </div>
        </div>

        {/* ── Shipping address ── */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-gray-900">
            <MapPin size={18} className="text-gray-400" />
            عنوان التوصيل
          </h2>
          <div className="grid grid-cols-1 gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
            <div className="flex items-start gap-2">
              <span className="shrink-0 text-gray-400 mt-0.5"><User size={14} /></span>
              <div>
                <span className="text-xs text-gray-500">الاسم</span>
                <p className="font-medium text-gray-900">{order.address?.name || "-"}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="shrink-0 text-gray-400 mt-0.5"><Phone size={14} /></span>
              <div>
                <span className="text-xs text-gray-500">الهاتف</span>
                <p className="font-medium text-gray-900">{order.address?.tel || "-"}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="shrink-0 text-gray-400 mt-0.5"><Building2 size={14} /></span>
              <div>
                <span className="text-xs text-gray-500">المدينة</span>
                <p className="font-medium text-gray-900">{order.address?.city || "-"}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="shrink-0 text-gray-400 mt-0.5"><MapPin size={14} /></span>
              <div>
                <span className="text-xs text-gray-500">العنوان</span>
                <p className="font-medium text-gray-900">{order.address?.address || "-"}</p>
              </div>
            </div>
            {order.address?.details && (
              <div className="flex items-start gap-2 sm:col-span-2">
                <span className="shrink-0 text-gray-400 mt-0.5"><FileText size={14} /></span>
                <div>
                  <span className="text-xs text-gray-500">تفاصيل إضافية</span>
                  <p className="font-medium text-gray-900">{order.address.details}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Actions card ── */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-gray-900">
            <ClipboardList size={18} className="text-gray-400" />
            إجراءات الطلب
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Status update */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-500">تغيير الحالة</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <select
                    className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-2.5 pr-3 pl-8 text-sm font-medium text-gray-700 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                      <option key={key} value={key}>
                        {cfg.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
                <button
                  onClick={saveStatus}
                  disabled={updating || status === order.status}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90 disabled:opacity-50"
                >
                  {updating ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                  حفظ
                </button>
              </div>
            </div>

            {/* Vendor assignment */}
            <div className="sm:col-span-2 lg:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-gray-500">تعيين مورد</label>
              <div className="relative">
                <select
                  className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-2.5 pr-3 pl-8 text-sm font-medium text-gray-700 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50"
                  value={orderVendorId}
                  disabled={vendorsLoading || assigningVendor}
                  onChange={(e) => assignVendor(e.target.value)}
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
                <ChevronDown size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                {assigningVendor && (
                  <Loader2 size={14} className="absolute left-8 top-1/2 -translate-y-1/2 animate-spin text-gray-400" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── Order items ── */}
        <div className="rounded-xl border border-gray-200 bg-white">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
            <h2 className="flex items-center gap-2 text-base font-semibold text-gray-900">
              <Package size={18} className="text-gray-400" />
              عناصر الطلب
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500">
                {order.items?.length || 0} منتج
              </span>
            </h2>
            {productsLoading && (
              <span className="flex items-center gap-1.5 text-xs text-gray-400">
                <Loader2 size={12} className="animate-spin" />
                تحميل البيانات...
              </span>
            )}
          </div>

          {/* Desktop table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500">المنتج</th>
                  <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500">SKU</th>
                  <th className="px-5 py-3 text-center text-xs font-semibold text-gray-500">الكمية</th>
                  <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500">سعر الوحدة</th>
                  <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500">الإجمالي</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(order.items || []).map((item: any, index: number) => {
                  const unitPrice = item.price ?? getItemProduct(item)?.price ?? 0;
                  return (
                    <tr key={index} className="transition-colors hover:bg-gray-50/50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-gray-50">
                            {getItemImage(item) ? (
                              <img
                                src={getImageUrl(getItemImage(item))}
                                alt={getItemName(item)}
                                className="h-full w-full object-cover"
                                onError={(e) => { e.currentTarget.src = "/logo.png"; }}
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center">
                                <Package size={18} className="text-gray-300" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-gray-900">
                              {getItemName(item)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded bg-gray-100 px-2 py-0.5 font-mono text-xs text-gray-600">
                          {getItemSku(item)}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-700">
                          {item.count}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-700">
                        {Number(unitPrice).toLocaleString()} <span className="text-xs text-gray-400">د.ع</span>
                      </td>
                      <td className="px-5 py-4 text-sm font-semibold text-gray-900">
                        {Number(item.totalPrice || 0).toLocaleString()} <span className="text-xs font-normal text-gray-400">د.ع</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="sm:hidden divide-y divide-gray-100">
            {(order.items || []).map((item: any, index: number) => {
              const unitPrice = item.price ?? getItemProduct(item)?.price ?? 0;
              return (
                <div key={index} className="flex gap-3 p-4">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-gray-50">
                    {getItemImage(item) ? (
                      <img
                        src={getImageUrl(getItemImage(item))}
                        alt={getItemName(item)}
                        className="h-full w-full object-cover"
                        onError={(e) => { e.currentTarget.src = "/logo.png"; }}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <Package size={20} className="text-gray-300" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-900">{getItemName(item)}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-gray-400">SKU: {getItemSku(item)}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        {item.count} × {Number(unitPrice).toLocaleString()} د.ع
                      </span>
                      <span className="text-sm font-bold text-gray-900">
                        {Number(item.totalPrice || 0).toLocaleString()} د.ع
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order summary footer */}
          <div className="border-t border-gray-200 bg-gray-50/50 px-5 py-4 sm:px-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>{itemsCount} عنصر</span>
                {order.cargoPrice != null && Number(order.cargoPrice) > 0 && (
                  <>
                    <span className="text-gray-300">|</span>
                    <span className="flex items-center gap-1">
                      <Truck size={14} />
                      توصيل: {Number(order.cargoPrice).toLocaleString()} د.ع
                    </span>
                  </>
                )}
                {order.promoCodeAmount != null && Number(order.promoCodeAmount) > 0 && (
                  <>
                    <span className="text-gray-300">|</span>
                    <span className="text-emerald-600">
                      خصم ({order.promoCode || 'كود'}): {Number(order.promoCodeAmount).toLocaleString()} د.ع
                    </span>
                  </>
                )}
              </div>
              <div className="flex items-center gap-2">
                <BadgeDollarSign size={20} className="text-primary" />
                <span className="text-lg font-bold text-gray-900">
                  {Number(order.totalPrice || 0).toLocaleString()}
                </span>
                <span className="text-sm text-gray-500">د.ع</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Notes ── */}
        {order.desc && (
          <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
            <h2 className="mb-3 flex items-center gap-2 text-base font-semibold text-gray-900">
              <FileText size={18} className="text-gray-400" />
              ملاحظات الطلب
            </h2>
            <p className="text-sm leading-relaxed text-gray-600">{order.desc}</p>
          </div>
        )}

      </div>
    </main>
  );
};

export default Page;
