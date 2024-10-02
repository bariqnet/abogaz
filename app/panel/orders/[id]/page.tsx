'use client';
import React, { use, useEffect, useState } from "react";
import { FaArrowAltCircleLeft, FaCalendar, FaEllipsisV, FaSearch } from "react-icons/fa";
import { Amplify } from "aws-amplify";
import config from '../../../aws-exports';
import { useParams } from "next/navigation";
 
import { format } from 'date-fns';
import axios from "axios";

Amplify.configure(config,{ ssr: true });


const Page = () => {
  const { id } = useParams();
  const [order, setOrder] = useState<any>({});

  useEffect(() => {
    try {
      axios
        .post(
          "https://cnloyesyeb.execute-api.us-east-1.amazonaws.com/dev/orders/getorders",
          { id: id }
        )
        .then((response) => {
          console.log('orders:',response.data.body[0] );
          setOrder(response.data.body[0]);
        });
    } catch (error) {
      console.error(error);
    }

  }
  , [id]);

  const formatDate = (dateString:any) => {
		const date = new Date(dateString);
		return format(date, 'dd.MM.yyyy - H:mm ');
	  };

  return (
    <>
      <main className="drawer-content">
        <div className="flex flex-col   w-screen sm:w-full p-10 space-y-5">
        <div className="p-8">
      {/* Order Info */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold">Order ID: 3453012</h2>
          <p className="text-gray-500">Wed, Aug 13, 2022, 4:34PM</p>
        </div>
        <button className="btn btn-primary">Change status</button>
      </div>

      {/* Main Information */}
      <div className="grid grid-cols-3 gap-8 mb-8">
        {/* Customer Info */}
        <div className="card bg-base-100 shadow-lg p-6">
          <h3 className="font-bold text-lg mb-4">Customer</h3>
          <p>John Alexander</p>
          <p>alex@example.com</p>
          <p>+998 99 22123456</p>
          <a href="#" className="text-primary">View profile</a>
        </div>

        {/* Order Info */}
        <div className="card bg-base-100 shadow-lg p-6">
          <h3 className="font-bold text-lg mb-4">Order Info</h3>
          <p>Shipping: Fargo express</p>
          <p>Pay method: Card</p>
          <p>Status: New</p>
          <a href="#" className="text-primary">Download info</a>
        </div>

        {/* Delivery Info */}
        <div className="card bg-base-100 shadow-lg p-6">
          <h3 className="font-bold text-lg mb-4">Deliver to</h3>
          <p>City: Tashkent, Uzbekistan</p>
          <p>Block A, House 123, Floor 2</p>
          <p>Po Box 10000</p>
          <a href="#" className="text-primary">View profile</a>
        </div>
      </div>

      {/* Product Details */}
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>Product</th>
              <th>Unit Price</th>
              <th>Quantity</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>T-shirt blue, XXL size</td>
              <td>$44.25</td>
              <td>2</td>
              <td>$99.50</td>
            </tr>
            <tr>
              <td>Winter jacket for men</td>
              <td>$7.50</td>
              <td>2</td>
              <td>$15.00</td>
            </tr>
            <tr>
              <td>Jeans wear for men</td>
              <td>$43.50</td>
              <td>2</td>
              <td>$102.04</td>
            </tr>
            <tr>
              <td>Product name color and size</td>
              <td>$99.00</td>
              <td>3</td>
              <td>$297.00</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3} className="text-right font-bold">Subtotal:</td>
              <td>$973.35</td>
            </tr>
            <tr>
              <td colSpan={3}  className="text-right font-bold">Shipping cost:</td>
              <td>$10.00</td>
            </tr>
            <tr>
              <td colSpan={3} className="text-right font-bold">Grand total:</td>
              <td>$983.00</td>
            </tr>
            <tr>
              <td colSpan={3} className="text-right font-bold">Status:</td>
              <td className="text-green-500">Payment done</td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Payment Info and Notes */}
      <div className="grid grid-cols-2 gap-8 mt-8">
        {/* Payment Info */}
        <div className="card bg-base-100 shadow-lg p-6">
          <h3 className="font-bold text-lg mb-4">Payment Info</h3>
          <p>Master Card **** **** 4768</p>
          <p>Business name: Grand Market LLC</p>
          <p>Phone: +1 (800) 555-154-52</p>
        </div>

        {/* Notes */}
        <div className="card bg-base-100 shadow-lg p-6">
          <h3 className="font-bold text-lg mb-4">Notes</h3>
          <textarea
            className="textarea textarea-bordered w-full"
            placeholder="Type some note"
          ></textarea>
          <button className="btn btn-secondary mt-4">Save note</button>
        </div>
      </div>

      <div className="mt-8">
        <button className="btn btn-primary">View Order Tracking</button>
      </div>
    </div>
        </div>
      </main>
    </>
  );
};

export default Page;
