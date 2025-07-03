"use client";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaEllipsisV, FaInfoCircle, FaPlus, FaSearch } from "react-icons/fa";
import { format, set } from "date-fns";

const Page = () => {
  const [blogsList, setBlogsList] = useState<any>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);  
  const [totalPages, setTotalPages]= useState(0);  
  const [vendorFilter, setVendorFilter] = useState("all");
  const [totalVendorDetails, setTotalVendorDetails] = useState(0);
  const [totalNoVendorDetails, setTotalNoVendorDetails] = useState(0);
const [limit, setLimit] = useState(10);
const [loading, setLoading] = useState(false);


  useEffect(() => {
    setLoading(true);
    axios
      .post(
        "https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/products/getproducts",{
          "page": currentPage,
          "limit": limit,
          "search": searchTerm,
          // "vendorFilter":vendorFilter
        }
      )
      .then((response) => {
        console.log('products',JSON.parse(response.data.body)); 
        setBlogsList(JSON.parse(response.data.body).results);
        setCurrentPage(JSON.parse(response.data.body).page);
        setTotalItems(JSON.parse(response.data.body).totalCount);
        setTotalPages(JSON.parse(response.data.body).totalPages);
        setTotalVendorDetails(JSON.parse(response.data.body).totalVendorDetails);
        setTotalNoVendorDetails(JSON.parse(response.data.body).totalNonVendorDetails); 
        setLoading(false);
      });
    
    }, [currentPage, searchTerm, vendorFilter,limit]);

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

            <label className="flex items-center gap-2">
              Page Size
              <select
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value))}
              className="select select-bordered"
              >
              <option value={10}>10</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={1000}>1000</option>
              
              </select>
            </label>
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
          {/* <div className="flex w-full mb-10">
            <div className="stats shadow">
                <div
                className={`stat cursor-pointer   ${vendorFilter === "with" ? "  bg-green-100 " : ""}`}
                onClick={() => {
                  // On click, update the page to show only vendor-filtered products.
                  if (vendorFilter === "with") {
                  setVendorFilter("all");
                  } else {
                  setVendorFilter("with");
                  }
                }}
                >
                <div className="stat-title"> Products Count</div>
                <div className="stat-value">
                  {totalVendorDetails}
                </div>
                <div className="stat-desc">طريق الشمس</div>
                </div>
              <div
                className={`stat cursor-pointer rounded-lg ${vendorFilter === "without" ? " bg-green-100" : ""}`}
                onClick={() => {
                  // On click, update the page to show only vendor-filtered products.
if(vendorFilter === "without"){
  console.log("vendorFilter",vendorFilter);
  setVendorFilter("all");
}else{
  setVendorFilter("without");
}
                }}
              >
                <div className="stat-title"> Products Count</div>
                <div className="stat-value">
                  {totalNoVendorDetails}
                </div>
                <div className="stat-desc"> بدون مورد</div>
              </div>
            </div>
          </div> */}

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
                  {loading ? (
                    <tr>
                      <td colSpan={9} className="text-center">
                        Loading...
                      </td>
                    </tr>
                  ) : (
                    filteredList.map((item: any, index: any) => (
                      <tr
                        onClick={() => {
                          window.location.href = "/panel/products/" + item._id;
                        }}
                        key={index}
                      >
                        <td>
                          <img
                            style={{ maxHeight: 100, width: 50 }}
                            src={
                              "https://djd1yxrzsg3j5.cloudfront.net/public/" +
                              (item.img && item.img.length > 0 ? item.img[0] : `vsh/images/${ item.sku}.jpg`)
                            }
                            onError={(e) => {
                              e.currentTarget.src = "../../logo.png";
                            }}
                            alt="Product Image"
                          />
                        </td>
                        <td>
                          {item.nameEn} <br />
                          {item.nameAr}
                        </td>
                        <td>
                          {item.brands.length === 0 ? "" : item.brands[0].nameEn}
                        </td>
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
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
          <div className="flex justify-center items-center mt-6 space-x-4">
              <button
                className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50 transition-colors hover:bg-gray-400"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              <span className="text-gray-700">
                Page {currentPage} of {totalPages}
              </span>
              <button
                className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50 transition-colors hover:bg-gray-400"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
        </div>
      </main>
    </>
  );
};

export default Page;
