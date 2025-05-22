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
          "https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/orders/getorders",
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
        "https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/orders",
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
        "https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/pharmacies/getpharmacies"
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
      <main className="drawer-content">
        <div className="flex flex-col   w-screen sm:w-full p-10 space-y-5">
          <div className="p-8 flex flex-col space-y-5">
            {/* Order Info */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-semibold text-primary">
                  Order Details
                </h2>
                <p className="text-gray-500">
                  {order.createdAt && formatDate(order.createdAt)}
                </p>
              </div>
              <button
                className="btn btn-primary btn-outline"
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
                        <img class="logo" src="../../logo.svg" alt="Logo" />
                        </div>
                        <div class="header">
                        <h1>فاتورة</h1>
                        <p>رقم الطلب: ${order.orderNo}</p>
                        <p>التاريخ: ${order.createdAt ? formatDate(order.createdAt) : ""}</p>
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
                          <td>${item.product.price} د.ع</td>
                          <td>${item.price} د.ع</td>
                          </tr>
                            `
                          )
                          .join("")}
                        </tbody>
                        </table>
                      </div>
                      <div>
                        <h2>السعر الإجمالي: ${order.totalPrice ? parseInt(order.totalPrice).toLocaleString() : ""} د.ع</h2>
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
                <FaPrint /> Print Invoice
              </button>
            </div>

            <div className="flex flex-col  w-full bg-white p-8 rounded-lg shadow-sm space-y-5">
              <h2 className="font-bold">Order information </h2>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full">
                <div className="flex flex-col w-full space-y-2">
                  <h2>order No.</h2>

                  <h2>{order.orderNo}</h2>
                </div>

                <div className="flex flex-col w-full space-y-2">
                  <h2>Customer Name</h2>
                  {order && order.address && order.address.name}
                </div>

                <div className="flex flex-col w-full space-y-2">
                  <h2>Total Price</h2>
                  <h2>
                    {order.totalPrice &&
                      parseInt(order.totalPrice).toLocaleString()}{" "}
                    د.ع
                  </h2>
                </div>
                <div className="flex flex-col w-fit space-y-2">
                  <h2>Status</h2>
                  {/* Modal State */}
                  {showModal && (
                    <div className="modal modal-open">
                      <div className="modal-box">
                        <h3 className="font-bold text-lg">Change Status</h3>
                        <select
                          className="select select-bordered w-full mt-2"
                          value={newStatus}
                          onChange={(e) => setNewStatus(e.target.value)}
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <textarea
                          className="textarea textarea-bordered w-full mt-2"
                          placeholder="Comment or description..."
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                        />
                        <div className="modal-action">
                          <button
                            onClick={() => setShowModal(false)}
                            className="btn btn-outline"
                          >
                            Cancel
                          </button>

                          <button
                            onClick={handleSaveStatus}
                            className="btn btn-primary"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Status Display */}
                  <div onClick={() => setShowModal(true)}>
                    {order.status === "pending" && (
                      <span className="bg-yellow-300 text-black px-2 py-1 rounded">
                        {order.status}
                      </span>
                    )}
                    {order.status === "processing" && (
                      <span className="bg-blue-300 text-black px-2 py-1 rounded">
                        {order.status}
                      </span>
                    )}
                    {order.status === "completed" && (
                      <span className="bg-green-300 text-black px-2 py-1 rounded">
                        {order.status}
                      </span>
                    )}
                    {order.status === "cancelled" && (
                      <span className="bg-red-300 text-black px-2 py-1 rounded">
                        {order.status}
                      </span>
                    )}
                    {![
                      "pending",
                      "processing",
                      "completed",
                      "cancelled",
                    ].includes(order.status) && (
                      <span className="bg-gray-300 text-black px-2 py-1 rounded">
                        {order.status || "N/A"}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col w-full col-span-1 space-y-2">
                  <h2>City</h2>
                  <h2>{order && order.address && order.address.city}</h2>
                </div>
                <div className="flex flex-col w-full col-span-1 space-y-2">
                  <h2>Area</h2>
                  <h2>{order && order.address && order.address.area}</h2>
                </div>
                <div className="flex flex-col w-full col-span-2 space-y-2">
                  <h2>Address</h2>
                  <h2>{order && order.address && order.address.address}</h2>
                </div>

                <div className="flex flex-col w-full col-span-1 space-y-2">
                  <h2>Tel</h2>
                  <h2>{order && order.address && order.address.tel}</h2>
                </div>

                <div className="flex flex-col w-full col-span-2 space-y-2">
                  <h2>Details</h2>
                  <h2>{order && order.address && order.address.details}</h2>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full"></div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full">
                <div className="flex flex-col w-full space-y-2">
                  <h2>Payment Type</h2>
                  <h2>{order.paymentType}</h2>
                </div>

                <div className="flex flex-col w-full space-y-2">
                  <h2>Created Date</h2>
                  <h2>{order.createdAt && formatDate(order.createdAt)}</h2>
                </div>

                <div className="flex flex-col w-full space-y-2">
                  <h2>Expected Delivery Date</h2>
                  <h2>
                    {order.createdAt &&
                      formatDate(
                        new Date(
                          new Date(order.createdAt).getTime() + 48 * 3600000
                        )
                      )}
                  </h2>
                </div>
              </div>
            </div>
            <div className="flex flex-col  w-full bg-white p-8 rounded-lg shadow-sm space-y-5">
              <h2 className="font-bold">Order Details </h2>

              <table className="table table-zebra w-full">
                <tbody>
                  <tr>
                    <td>Product Name</td>
                    <td>Count</td>
                    <td>Item Price</td>
                    <td>Total Price</td>
                    <td>Vendor</td>
                    <td>Vendor Product Name</td>
                    <td>Vendor Product No</td>
                    <td>Vendor Product Barcode</td>
                  </tr>
                </tbody>

                <tbody>
                  {order.items &&
                    order.items.map((item: any, index: number) => (
                      <tr key={index}>
                        <td>      <img
                            style={{ maxHeight: 100, width: 50 }}
                            src={
                              "https://djd1yxrzsg3j5.cloudfront.net/public/" +
                              (item.product.img && item.product.img.length > 0 ? item.product.img[0] : "")
                            }
                            onError={(e) => {
                              e.currentTarget.src = "../../logo.svg";
                            }}
                            alt="Product Image"
                          /></td>
                        <td>{item.product.nameEn}</td>
                        <td>{item.count}</td>
                        <td>{item.product.price} د.ع</td>
                        <td>{item.price} د.ع</td>
                        <td>
                          {item.product.vendorDetails &&
                            item.product.vendorDetails.vendorName}
                        </td>
                        <td>
                          {item.product.vendorDetails &&
                            item.product.vendorDetails.productName}
                        </td>
                        <td>
                          {item.product.vendorDetails &&
                            item.product.vendorDetails.cardNo}
                        </td>
                        <td>
                          {item.product.vendorDetails &&
                            item.product.vendorDetails.barcode}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col  w-full bg-white p-8 rounded-lg shadow-sm space-y-5">
              <h2 className="font-bold">Customer Notes</h2>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full">
                <div className="flex flex-col w-full col-span-4 space-y-2">
                  <textarea
                    className="input input-bordered rounded-none bordered  w-full"
                    value={order.desc}
                  />
                </div>
              </div>
            </div>

            <div className=" w-full flex space-x-5   justify-end">
              <button className="btn btn-wide btn-outline">cancel</button>
              {order.status !== "delivered" && (
                <button
                  className="btn btn-wide btn-primary"
                  onClick={async () => {
                    const statusCycle = [
                      "pending",
                      "preparing",
                      "shipping",
                      "delivered",
                    ];
                    const currentIndex = statusCycle.findIndex(
                      (s) => s === order.status
                    );
                    const newIndex =
                      currentIndex === -1 ||
                      currentIndex === statusCycle.length - 1
                        ? 0
                        : currentIndex + 1;
                    const newStatus = statusCycle[newIndex];

                    console.log("Order status changed to:", newStatus);

                    console.log("order", {
                      _id: order._id,
                      data: {
                        status: newStatus,
                      },
                    });

                    try {
                      const result = await Swal.fire({
                        title: "Are you sure?",
                        text: `Do you really want to change status to ${newStatus}?`,
                        icon: "warning",
                        showCancelButton: true,
                        confirmButtonText: "Yes, change it!",
                      });
                      if (!result.isConfirmed) return;

                      const response = await axios.put(
                        "https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/orders",
                        {
                          _id: order._id,
                          data: {
                            status: newStatus,
                          },
                        }
                      );
                      console.log("response", response);
                      setOrder({ ...order, status: newStatus });
                    } catch (error) {
                      console.error(error);
                    }
                  }}
                >
                  Next Status:{" "}
                  {(() => {
                    const statusCycle = [
                      "pending",
                      "preparing",
                      "shipping",
                      "delivered",
                    ];
                    const currentIndex = statusCycle.findIndex(
                      (s) => s === order.status
                    );
                    return currentIndex === -1 ||
                      currentIndex === statusCycle.length - 1
                      ? statusCycle[0]
                      : statusCycle[currentIndex + 1];
                  })()}
                </button>
              )}

              <button className="btn btn-wide btn-primary">Save</button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Page;
