"use client";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaEllipsisV, FaInfoCircle, FaPlus, FaSearch } from "react-icons/fa";
import { format } from "date-fns";

const Page = () => {
  const [blogsList, setBlogsList] = useState<any>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    axios
      .post(
        "https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/products/getproducts"
      )
      .then((response) => {
        setBlogsList(response.data.body);
      });
  }, []);

  const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    return format(date, "dd.MM.yyyy - H:mm ");
  };

  const filteredList = blogsList.filter((item: any) => {
    const text = searchTerm.toLowerCase();
    return (
      item.nameEn?.toLowerCase().includes(text) ||
      item.nameAr?.toLowerCase().includes(text) ||
      item.category[0]?.nameEn?.toLowerCase().includes(text) ||
      item.subcategories[0]?.nameEn?.toLowerCase().includes(text) ||
      item.thirdsubcategories[0]?.nameEn?.toLowerCase().includes(text) ||
      item.vendorDetails?.vendorName?.toLowerCase().includes
    );
  });

  return (
    <>
      <main className="drawer-content">
        <div className="flex flex-col w-screen sm:w-full p-10">
          <div className="flex flex-row w-full justify-between my-10">
            <div>
              <h2 className="card-title">
                <a className="link-hover link text-4xl">
                  Products ({filteredList.length})
                </a>
              </h2>
            </div>

            <div className="flex space-x-5">
              <label className="input shadow-sm flex items-center gap-2">
                <div className="text-primary">
                  <FaSearch />
                </div>
                <input
                  type="text"
                  className="grow"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </label>
              <div className="flex space-x-5">
                <Link
                  href="/panel/products/new-product"
                  className="btn btn-primary"
                >
                  <FaPlus />
                </Link>
              </div>
            </div>
          </div>
          <div className="flex w-full mb-10">
            <div className="stats shadow">
              <div
                className="stat cursor-pointer"
                onClick={() => {
                  // On click, update the page to show only vendor-filtered products.

                  setSearchTerm("طريق الشمس");
                }}
              >
                <div className="stat-title"> Products Count</div>
                <div className="stat-value">
                  {blogsList.filter((item: any) => item.vendorDetails).length}
                </div>
                <div className="stat-desc">طريق الشمس</div>
              </div>
              <div
                className="stat cursor-pointer"
                onClick={() => {
                  // On click, update the page to show only vendor-filtered products.

                  setSearchTerm("طريق الشمس");
                }}
              >
                <div className="stat-title"> Products Count</div>
                <div className="stat-value">
                  {blogsList.filter((item: any) => !item.vendorDetails).length}
                </div>
                <div className="stat-desc"> بدون مورد</div>
              </div>
            </div>
          </div>

          <section className="card col-span-12 overflow-hidden bg-base-100 shadow-sm xl:col-span-12">
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th> </th>
                    <th> Title</th>
                    <th>Brand</th>
                    <th>Category</th>
                    <th>Subcategory</th>
                    <th>third Category</th>
                    <th>Status</th>
                    <th></th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredList.map((item: any, index: any) => (
                    <tr
                      onClick={() => {
                        window.location.href = "/panel/products/" + item._id;
                      }}
                      key={index}
                    >
                      <img
                        style={{ width: "100px" }}
                        src={
                          "https://djd1yxrzsg3j5.cloudfront.net/public/" +
                          (item.img && item.img.length > 0 ? item.img[0] : "")
                        }
                        onError={(e) => {
                          e.currentTarget.src = "../../logo.svg";
                        }}
                        alt="Product Image"
                      />
                      <td>
                        {item.nameEn} <br />
                        {item.nameAr}
                      </td>
                      <td></td>
                      <td>
                        {item.category.length === 0
                          ? ""
                          : item.category[0].nameEn}
                      </td>
                      <td>
                        {item.subcategories.length === 0
                          ? ""
                          : item.subcategories[0].nameEn}
                      </td>
                      <td>
                        {item.thirdsubcategories.length === 0
                          ? ""
                          : item.thirdsubcategories[0].nameEn}
                      </td>
                      <td>
                        {item.vendorDetails && item.vendorDetails.vendorName}
                      </td>
                      <td>
                        <a
                          href="#"
                          className="badge badge-success badge-md rounded-sm"
                        >
                          {item.isActive ? "Active" : "Active"}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export default Page;
