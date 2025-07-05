"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FaRegUser, FaPhone, FaRegEnvelope, FaMapPin, FaBuilding } from "react-icons/fa";
import Swal from "sweetalert2";
import axios from "axios";

type Customer = {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  company?: string;
};

const Page = () => {
  const [customer, setCustomer] = useState<Customer>({});
  const [loading, setLoading] = useState(false);

  const saveHandler = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        "https://your-api-endpoint/customers",
        customer,
        { headers: { "Content-Type": "application/json" } }
      );
      if (response.data.statusCode !== 200) {
        Swal.fire("Error", "An error occurred", "error");
      } else {
        Swal.fire("Success", "Customer created", "success").then(() => {
          window.location.href = "/panel/customers";
        });
      }
    } catch (error) {
      Swal.fire("Error", "An error occurred", "error");
    }
    setLoading(false);
  };

  return (
    <main className="drawer-content">
      <div className="flex flex-col w-screen sm:w-full p-10">
        <div className="flex flex-row w-full justify-between my-10">
          <h2 className="card-title">
            <a className="link-hover link text-4xl">New Customer</a>
          </h2>
        </div>
        <div className="flex flex-col space-y-10">
          <div className="sm:card-body flex-col">
            <div className="flex space-y-10 flex-col w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex-col w-full space-y-2">
                  <h2 className="card-title text-lg">
                    <FaRegUser /> Name
                  </h2>
                  <input
                    type="text"
                    placeholder="Customer name"
                    className="input input-bordered w-full max-w-lg"
                    value={customer.name || ""}
                    onChange={(e) =>
                      setCustomer({ ...customer, name: e.target.value })
                    }
                  />
                </div>
                <div className="flex-col w-full space-y-2">
                  <h2 className="card-title text-lg">
                    <FaBuilding /> Company Name
                  </h2>
                  <input
                    type="text"
                    placeholder="Company name"
                    className="input input-bordered w-full max-w-lg"
                    value={customer.company || ""}
                    onChange={(e) =>
                      setCustomer({ ...customer, company: e.target.value })
                    }
                  />
                </div>
                <div className="flex-col w-full space-y-2">
                  <h2 className="card-title text-lg">
                    <FaRegEnvelope /> Email
                  </h2>
                  <input
                    type="email"
                    placeholder="Email"
                    className="input input-bordered w-full max-w-lg"
                    value={customer.email || ""}
                    onChange={(e) =>
                      setCustomer({ ...customer, email: e.target.value })
                    }
                  />
                </div>
                <div className="flex-col w-full space-y-2">
                  <h2 className="card-title text-lg">
                    <FaPhone /> Phone
                  </h2>
                  <input
                    type="text"
                    placeholder="Phone"
                    className="input input-bordered w-full max-w-lg"
                    value={customer.phone || ""}
                    onChange={(e) =>
                      setCustomer({ ...customer, phone: e.target.value })
                    }
                  />
                </div>
                <div className="flex-col w-full space-y-2">
                  <h2 className="card-title text-lg">
                    <FaMapPin /> Address
                  </h2>
                  <input
                    type="text"
                    placeholder="Address"
                    className="input input-bordered w-full max-w-lg"
                    value={customer.address || ""}
                    onChange={(e) =>
                      setCustomer({ ...customer, address: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-end space-y-5 sm:space-y-0 sm:space-x-5">
            <Link
              href={"/panel/customers"}
              className="btn btn-outline w-full sm:btn-wide"
            >
              Cancel
            </Link>
            <button
              onClick={saveHandler}
              className="btn btn-primary w-full sm:btn-wide"
              disabled={loading}
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Page;
