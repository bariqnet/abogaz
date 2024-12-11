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

Amplify.configure(config, { ssr: true });

const Page = () => {
  const { id } = useParams();
  const [order, setOrder] = useState<any>({});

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

  const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    return format(date, "dd.MM.yyyy - H:mm ");
  };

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
                <p className="text-gray-500">Wed, Aug 13, 2022, 4:34PM</p>
              </div>
              <button className="btn btn-primary btn-outline">
                <FaPrint></FaPrint> Print Invoice
              </button>
            </div>

            <div className="flex flex-col  w-full bg-white p-8 rounded-lg shadow-sm space-y-5">
              <h2 className="font-bold">Order information </h2>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full">
                <div className="flex flex-col w-full space-y-2">
                  <h2>order No.</h2>
                  <input
                    type="text"
                    className="input input-bordered rounded-none bordered max-w-xs "
                    value={order.id}
                  />
                </div>

                <div className="flex flex-col w-full space-y-2">
                  <h2>Customer Name</h2>
                  <input
                    type="text"
                    className="input input-bordered rounded-none bordered max-w-xs "
                    value={order.id}
                  />
                </div>

                <div className="flex flex-col w-full space-y-2">
                  <h2>Pharmacy</h2>
                 
                  <h2>{order.pharmacies&& order.pharmacies.length > 0 ? order.pharmacies[0].nameEn : 'No Pharmacy'}
                  </h2>

                </div>

                <div className="flex flex-col w-full space-y-2">
                  <h2>Total Price</h2>
                  <input
                    type="text"
                    className="input input-bordered rounded-none bordered max-w-xs "
                    value={order.id}
                  />
                </div>

                <div className="flex flex-col w-full col-span-4 space-y-2">
                  <h2>Address</h2>
                  <textarea
                    className="input input-bordered rounded-none bordered  w-full"
                    value={order.id}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full"></div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full">
                <div className="flex flex-col w-full space-y-2">
                  <h2>Status</h2>
                  <h2>{ order.status}</h2>

                </div>

                <div className="flex flex-col w-full space-y-2">
                  <h2>Payment Type</h2>
                  <h2>{ order.paymentType}</h2>

                </div>

                <div className="flex flex-col w-full space-y-2">
                  <h2>Created Date</h2>
                  <h2>{ order.createdAt}</h2>

                </div>

                <div className="flex flex-col w-full space-y-2">
                  <h2>Expected Delivery Date</h2>
                 <h2>{ order.createdAt}</h2>
                </div>
              </div>
            </div>
            <div className="flex flex-col  w-full bg-white p-8 rounded-lg shadow-sm space-y-5">
              <h2 className="font-bold">Order Details </h2>

              <table className="table table-zebra w-full">
                <thead>
                  {order.items &&
                    order.items.map((product: any, index: number) => (
                      <tr key={index}>
                        <td>{product.name}</td>
                        <td>{product.quantity}</td>
                        <td>{product.price}</td>
                        <td>{product.total}</td>
                      </tr>
                    ))}
                </thead>
                <tbody>
                  <tr>
                    <td>Product Name</td>
                    <td>1</td>
                    <td>100</td>
                    <td>100</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-col  w-full bg-white p-8 rounded-lg shadow-sm space-y-5">
              <h2 className="font-bold">Customer Notes</h2>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full">
                <div className="flex flex-col w-full col-span-4 space-y-2">
                  <textarea
                    className="input input-bordered rounded-none bordered  w-full"
                    value={order.id}
                  />  
                </div>
              </div>
            </div>

            <div className=" w-full flex space-x-5   justify-end">
            <button className="btn btn-wide btn-outline">cancel</button>
            <button className="btn btn-wide btn-primary">Save</button>
              
                    
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Page;
