"use client";
import React, { use, useEffect, useState } from "react";
import {
  FaArrowAltCircleLeft,
  FaCalendar,
  FaEllipsisV,
  FaPrint,
  FaSearch,
} from "react-icons/fa";
import { Amplify } from "aws-amplify";
import config from "../../../aws-exports";
import { useParams } from "next/navigation";

import { format } from "date-fns";
import axios from "axios";
import Swal from "sweetalert2";

Amplify.configure(config, { ssr: true });

const Page = () => {
  const { id } = useParams();
  const [order, setOrder] = useState<any>({
    address: {
      name: "",
      phone: "",
      address: "",
    },
    items: [],
    pharmacies: [],
  });

  const [pharmaciesList, setPharmaciesList] = useState<any>([]);

  const [showModal, setShowModal] = useState(false);
  const [newStatus, setNewStatus] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    try {
      axios
        .post(
          "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/orders/getorders",
          { id: id }
        )
        .then((response) => {
          console.log("orders:", response.data.body[0]);
          setOrder(response.data.body[0]);
        });
    } catch (error) {
      console.error(error);
    }
  }, [id]);

  const handleSaveStatus = async () => {
    try {
      const response = await axios.put(
        "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/orders",
        {
          id: order.id,
          status: newStatus,
          description: description,
        }
      );
      console.log("response", response);
      setShowModal(false);
      setOrder({ ...order, status: newStatus });
    } catch (error) {
      console.error(error);
    }
  };

  const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    return format(date, "dd.MM.yyyy - H:mm a");
  };

  useEffect(() => {
    axios
      .post(
        "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/pharmacies/getpharmacies"
      )
      .then((res) => {
        console.log("res", res);
        return res;
      })
      .then((data) => {
        console.log("data", data);

        if (data.data.statusCode == 200) {
          console.log("ph", data.data.body);
          setPharmaciesList(data.data.body);
        }
      })
      .catch((error) => {
        console.log("error", error);
      });
  }, []);

  return (
    <>
      <main className="drawer-content" dir="rtl">
        <div className="flex flex-col w-screen sm:w-full p-10 space-y-5">
          <div className="p-8 flex flex-col space-y-5">
        {/* Order Info */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold text-blue-700">
          تفاصيل الطلب{" "}
          {order && order.users && order.users.length > 0 && (
            <span className="badge badge-secondary rounded-sm">
              {order.users[0].fullName}
            </span>
          )}
            </h2>
            <p className="text-gray-500">
          {order.createdAt && formatDate(order.createdAt)}
            </p>
          </div>

          <button
            className="btn bg-gradient-to-r from-purple-600 to-blue-600 text-white btn-outline flex items-center gap-2"
            onClick={() => {
          const invoiceWindow = window.open("", "_blank");
          invoiceWindow?.document.write(`
              <html>
              <head>
              <title>فاتورة</title>
              <style>
              body {
              font-family: Arial, sans-serif;
              padding: 20px;
              direction: rtl;
              text-align: right;
              }
              .invoice {
              max-width: 800px;
              margin: auto;
              display: flex;
              flex-direction: row-reverse;
              justify-content: space-between;
              align-items: center;
              }
              .logo {
              max-width: 150px;
              }
              .header {
              text-align: center;
              margin-bottom: 20px;
              }
              table {
              width: 100%;
              border-collapse: collapse;
              }
              th, td {
              border: 1px solid #000;
              padding: 8px;
              text-align: right;
              }
              </style>
              </head>
              <body>
              <div class="invoice">
            <div>
            <img class="logo" src="../../logo.png" alt="Logo" />
            </div>
            <div class="header">
            <h1>فاتورة</h1>
            <p>رقم الطلب: ${order.orderNo}</p>
            <p>التاريخ: ${
              order.createdAt ? formatDate(order.createdAt) : ""
            }</p>
            </div>
              </div>
              <div>
            <h2>تفاصيل العميل</h2>
            <p>الاسم: ${order.address.name}</p>
            <p>الهاتف: ${order.address.tel}</p>
            <p>العنوان: ${order.address.address}</p>
            <p>تفاصيل: ${order.address.details}</p>
              </div>
              <div>
            <h2>عناصر الطلب</h2>
            <table>
            <thead>
              <tr>
              <th>المنتج</th>
              <th>الكمية</th>
              <th>السعر</th>
              <th>المجموع</th>
              </tr>
            </thead>
            <tbody>
              ${order.items
                .map(
              (item: any) => `
              <tr>
              <td>${item.product.nameAr}</td>
              <td>${item.count}</td>
              <td>${item.product && item.product.price} د.ع</td>
              <td>${item.price} د.ع</td>
              </tr>
                `
                )
                .join("")}
            </tbody>
            </table>
              </div>
              <div>
            <h2>السعر الإجمالي: ${
              order.totalPrice
                ? parseInt(order.totalPrice).toLocaleString()
                : ""
            } د.ع</h2>
              </div>
              </body>
              </html>
            `);
          invoiceWindow?.document.close();
          invoiceWindow?.focus();
          invoiceWindow?.print();
          invoiceWindow?.close();
            }}
          >
            <FaPrint /> طباعة الفاتورة
          </button>
        </div>

        <div className="flex flex-col w-full bg-white p-8 rounded-lg shadow-sm space-y-5">
          <h2 className="font-bold text-blue-700">معلومات الطلب</h2>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full">
            <div className="flex flex-col w-full space-y-2">
          <h2 className="text-sm text-gray-600">رقم الطلب</h2>
          <h2 className="font-medium">{order.orderNo}</h2>
            </div>

            <div className="flex flex-col w-full space-y-2">
          <h2 className="text-sm text-gray-600">اسم العميل</h2>
          <div className="font-medium">
            {order && order.address && order.address.name}
          </div>
            </div>

            <div className="flex flex-col w-full space-y-2">
          <h2 className="text-sm text-gray-600">السعر الإجمالي</h2>
          <h2 className="font-medium">
            {order.totalPrice && parseInt(order.totalPrice).toLocaleString()}{" "}
            د.ع
          </h2>
            </div>

            <div className="flex flex-col w-fit space-y-2"> 
          <h2 className="text-sm text-gray-600">الحالة</h2>

          <div onClick={() => setShowModal(true)} className="cursor-pointer">
            {order.status === "pending" && (
              <span className="inline-block bg-yellow-200 text-black px-2 py-1 rounded">
            {order.status}
              </span>
            )}
            {order.status === "preparing" && (
              <span className="inline-block bg-blue-200 text-black px-2 py-1 rounded">
            {order.status}
              </span>
            )}
            {order.status === "ready to pick" && (
              <span className="inline-block bg-purple-200 text-black px-2 py-1 rounded">
            {order.status}
              </span>
            )}
            {order.status === "shipping" && (
              <span className="inline-block bg-sky-200 text-black px-2 py-1 rounded">
            {order.status}
              </span>
            )}
            {order.status === "delivered" && (
              <span className="inline-block bg-green-200 text-black px-2 py-1 rounded">
            {order.status}
              </span>
            )}
            {order.status === "cancelled" && (
              <span className="inline-block bg-red-200 text-black px-2 py-1 rounded">
            {order.status}
              </span>
            )}
            {![
              "pending",
              "preparing",
              "ready to pick",
              "shipping",
              "delivered",
              "cancelled",
            ].includes(order.status) && (
              <span className="inline-block bg-gray-200 text-black px-2 py-1 rounded">
            {order.status || "غير متاح"}
              </span>
            )}
          </div>
            </div>

            <div className="flex flex-col w-full col-span-1 space-y-2">
          <h2 className="text-sm text-gray-600">المدينة</h2>
          <h2 className="font-medium"> 
            {order && order.address && order.address.city}
          </h2>
            </div>

            <div className="flex flex-col w-full col-span-1 space-y-2">
          <h2 className="text-sm text-gray-600">المنطقة</h2>
          <h2 className="font-medium">
            {order && order.address && order.address.area}
          </h2>
            </div>

            <div className="flex flex-col w-full col-span-2 space-y-2">
          <h2 className="text-sm text-gray-600">العنوان</h2>
          <h2 className="font-medium"> 
            {order && order.address && order.address.address}
          </h2>
            </div>

            <div className="flex flex-col w-full col-span-1 space-y-2">
          <h2 className="text-sm text-gray-600">الهاتف</h2>
          <h2 className="font-medium">
            {order && order.address && order.address.tel}
          </h2>
            </div>

            <div className="flex flex-col w-full col-span-2 space-y-2"> 
          <h2 className="text-sm text-gray-600">تفاصيل إضافية</h2>
          <h2 className="font-medium">
            {order && order.address && order.address.details}
          </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full">
            <div className="flex flex-col w-full space-y-2">
          <h2 className="text-sm text-gray-600">طريقة الدفع</h2>
          <h2 className="font-medium">{order.paymentType}</h2>
            </div>

            <div className="flex flex-col w-full space-y-2"> 
          <h2 className="text-sm text-gray-600">تاريخ الإنشاء</h2>
          <h2 className="font-medium">
            {order.createdAt && formatDate(order.createdAt)}
          </h2>
            </div>

            <div className="flex flex-col w-full space-y-2"> 
          <h2 className="text-sm text-gray-600">الموعد المتوقع للتسليم</h2>
          <h2 className="font-medium">
            {order.createdAt &&
              formatDate(
            new Date(new Date(order.createdAt).getTime() + 48 * 3600000)
              )}
          </h2>
            </div>
          </div>
        </div>

        <div className="flex flex-col w-full bg-white p-8 rounded-lg shadow-sm space-y-5">
          <h2 className="font-bold text-blue-700">تفاصيل العناصر</h2>

          <table className="table table-zebra w-full">
            <tbody>
          <tr>
            <td>صورة</td>
            <td>اسم المنتج</td>
            <td>الكمية</td>
            <td>سعر القطعة</td>
            <td>السعر</td>
            <td>المورد</td>
            <td>اسم المورد</td>
            <td>رقم المورد</td>
            <td>باركود المورد</td>
          </tr>
            </tbody>

            <tbody>
          {order.items &&
            order.items.map((item: any, index: number) => (
              <tr key={index}>
            <td>
              <img
                style={{ maxHeight: 100, width: 50 }}
                src={
              "https://djd1yxrzsg3j5.cloudfront.net/public/" +
              (item.product && item.product.img && item.product.img.length > 0
                ? item.product.img[0]
                : "")
                }
                onError={(e) => {
              e.currentTarget.src = "../../logo.png";
                }}
                alt="صورة المنتج"
              />
            </td>
            <td>{item.product && item.product.nameEn}</td>
            <td>{item.count}</td>
            <td>{item.product && item.product.price} د.ع</td>
            <td>{item.product && item.price} د.ع</td>
            <td>
              {item.product &&
                item.product.vendorDetails &&
                item.product.vendorDetails.vendorName}
            </td>
            <td>
              {item.product &&
                item.product.vendorDetails &&
                item.product.vendorDetails.productName}
            </td>
            <td>
              {item.product &&
                item.product.vendorDetails &&
                item.product.vendorDetails.cardNo}
            </td>
            <td>
              {item.product &&
                item.product.vendorDetails &&
                item.product.vendorDetails.barcode}
            </td>
              </tr>
            ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col w-full bg-white p-8 rounded-lg shadow-sm space-y-5"> 
          <h2 className="font-bold text-blue-700">ملاحظات العميل</h2>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full"> 
            <div className="flex flex-col w-full col-span-4 space-y-2">
          <textarea
            className="input input-bordered rounded-none bordered w-full"
            value={order.desc}
            readOnly
          />
            </div>
          </div>
        </div>

        <div className="w-full flex space-x-5 justify-end">
          <button className="btn btn-outline">إلغاء</button>

          {order.status !== "delivered" && (
            <button
          className="btn bg-gradient-to-r from-purple-600 to-blue-600 text-white"
          onClick={async () => {
            const statusCycle = [
              "pending",
              "preparing",
              "ready to pick",
              "shipping",
              "delivered",
            ];
            const currentIndex = statusCycle.findIndex((s) => s === order.status);
            const newIndex =
              currentIndex === -1 || currentIndex === statusCycle.length - 1
            ? 0
            : currentIndex + 1;
            const newStatus = statusCycle[newIndex];

            try {
              const result = await Swal.fire({
            title: "هل أنت متأكد؟",
            text: `هل تريد تغيير الحالة إلى ${newStatus}؟`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "نعم، غيّر الحالة",
            cancelButtonText: "إلغاء",
              });
              if (!result.isConfirmed) return;

              const response = await axios.put(
            "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/orders",
            {
              _id: order._id,
              data: {
                status: newStatus,
              },
            }
              );
              setOrder({ ...order, status: newStatus });
            } catch (error) {
              console.error(error);
            }
          }}
            >
          الحالة التالية:{" "}
          {(() => {
            const statusCycle = [
              "pending",
              "preparing",
              "ready to pick",
              "shipping",
              "delivered",
            ];
            const currentIndex = statusCycle.findIndex((s) => s === order.status);
            return currentIndex === -1 || currentIndex === statusCycle.length - 1
              ? statusCycle[0]
              : statusCycle[currentIndex + 1];
          })()}
            </button>
          )}

          <button className="btn bg-blue-600 text-white">حفظ</button>
        </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Page;
