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
  }
  ,[]);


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
                <p className="text-gray-500">{ order.createdAt && formatDate(order.createdAt)}</p>
             

              </div>
                <button
                  className="btn btn-primary btn-outline"
                  onClick={() => {
                    const invoiceWindow = window.open("", "_blank");
                    invoiceWindow?.document.write(`
                      <html>
                        <head>
                          <title>Invoice</title>
                          <style>
                            body {
                              font-family: Arial, sans-serif;
                              padding: 20px;
                            }
                            .invoice {
                              max-width: 800px;
                              margin: auto;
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
                              text-align: left;
                            }
                          </style>
                        </head>
                        <body>
                          <div class="invoice">
                            <div class="header">
                              <h1>Invoice</h1>
                              <p>Order No: ${order.orderNo}</p>
                              <p>Date: ${order.createdAt ? formatDate(order.createdAt) : ""}</p>
                            </div>
                            <div>
                              <h2>Customer Details</h2>
                              <p>Name: ${order.address.name}</p>
                              <p>Phone: ${order.address.phone}</p>
                              <p>Address: ${order.address.address}</p>
                            </div>
                            <div>
                              <h2>Order Items</h2>
                              <table>
                                <thead>
                                  <tr>
                                    <th>Product</th>
                                    <th>Quantity</th>
                                    <th>Price</th>
                                    <th>Total</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  ${order.items.map((item: any) => `
                                    <tr>
                                      <td>${item.product.title}</td>
                                      <td>${item.count}</td>
                                      <td>${item.product.price} IQD</td>
                                      <td>${item.price} IQD</td>
                                    </tr>
                                  `).join('')}
                                </tbody>
                              </table>
                            </div>
                            <div>
                              <h2>Total Price: ${order.totalPrice ? parseInt(order.totalPrice).toLocaleString() : ""} IQD</h2>
                            </div>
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                <div className="flex flex-col w-full space-y-2">
                  <h2>order No.</h2>
                 
                 <h2>{order.orderNo}</h2>
                </div>

                
   

                <div className="flex flex-col w-full space-y-2">
                  <h2>Created Date</h2>
                  <h2>{ order.createdAt && formatDate(order.createdAt)}</h2>

                </div>

                <div className="flex flex-col w-full space-y-2">
                  <h2>Expected Delivery Date</h2>
                <h2>{order.createdAt &&  formatDate(new Date(new Date(order.createdAt).getTime() + 48 * 3600000))}</h2>
                </div>

                
              </div>
              
            </div>
            <div className="flex flex-col  w-full bg-white p-8 rounded-lg shadow-sm space-y-5">
              <h2 className="font-bold">Order Details </h2>

              <table className="table table-zebra w-full">
              <tbody>
                  <tr>
                  <td>Vendor Product Name</td>
                    <td>Vendor Product No</td>
                    <td>Vendor Product Barcode</td>

                    <td>Count</td>
             
                    <td>Product Name (system)</td>

           
                  </tr>
                </tbody>

                <tbody>
                  {order.items &&
                    order.items.map((item: any, index: number) => (
                      <tr key={index}>
                           <td>{item.product.vendorDetails &&item.product.vendorDetails.productName}</td>
                        <td>{item.product.vendorDetails &&item.product.vendorDetails.cardNo}</td>
                        <td>{item.product.vendorDetails &&item.product.vendorDetails.barcode}</td>
                        <td>{item.count}</td>
       
                      
                        <td>{item.product.nameEn}</td>

                      </tr>
                    ))}
                </tbody>
              
              </table>
            </div>

            <div className="flex flex-col  w-full bg-white p-8 rounded-lg shadow-sm space-y-5">
              <h2 className="font-bold">Depo Notes</h2>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full">
                <div className="flex flex-col w-full col-span-4 space-y-2">
                  <textarea
                    className="input input-bordered rounded-none bordered  w-full"
                    value={order.desc}
                    onChange={(e) => setOrder({ ...order, depoDesc: e.target.value })}
                  />  
                </div>
              </div>
            </div>
            
            <div className="flex flex-col  w-full bg-white p-8 rounded-lg shadow-sm space-y-5">
              <h2 className="font-bold">Customer Notes</h2>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full">
                <div className="flex flex-col w-full col-span-4 space-y-2">
                  <textarea
                    className="input input-bordered rounded-none bordered  w-full"
                    value={order.desc}
                    onChange={(e) => setOrder({ ...order, desc: e.target.value })}
                  />  
                </div>
              </div>
            </div>

            <div className=" w-full flex space-x-5   justify-end">
            <button className="btn btn-wide btn-outline">cancel</button>
            { order.status !== "delivered" && (
   <button
   className="btn btn-wide btn-primary"
   onClick={async () => {
   const statusCycle = ["pending", "preparing", "shipping", "delivered"];
   const currentIndex = statusCycle.findIndex((s) => s === order.status);
   const newIndex =
     currentIndex === -1 || currentIndex === statusCycle.length - 1
     ? 0
     : currentIndex + 1;
   const newStatus = statusCycle[newIndex];

   console.log("Order status changed to:", newStatus);

   console.log("order", {
       
     "_id": order._id,
     "data": {
       status: newStatus,
   
 
 }});  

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
      "_id": order._id,
      "data": {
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
     Next Status: {
     (() => {
       const statusCycle = ["pending", "preparing", "shipping", "delivered"];
       const currentIndex = statusCycle.findIndex((s) => s === order.status);
       return currentIndex === -1 || currentIndex === statusCycle.length - 1
       ? statusCycle[0]
       : statusCycle[currentIndex + 1];
     })()
     }
 </button>)
            }
           
            <button className="btn btn-wide btn-primary">Save</button>
              
                    
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Page;
