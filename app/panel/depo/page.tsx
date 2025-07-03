"use client";
import axios from "axios";
import { useState, useEffect } from "react";
import { FaCheck, FaPlus, FaSearch, FaSync } from "react-icons/fa";
import Swal from "sweetalert2";

export default function ProductsPage() {
  const [products, setProducts] = useState([
    {
      cardNo: "",
      barcode: "",
      name: "",
      stock: false,
      price: 0,
      mainPoduct: [],
      productDetails: [],
    },
  ]);
  const [selectedProduct, setSelectedProduct] = useState<any[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const limit = 100;
  const [productIdModel, setproductIdModel] = useState(false);
  const [mainProduct, setMainProduct] = useState({
    mainProductId: "",
    vendorDetails: {
      vendorName: "",
      productName: "",
      cardNo: "",
      barcode: "",
    },
  });
    const [update, setUpdate] = useState(0);
  const [loading, setLoading] = useState(false);

  const updateMainProduct = () => {
    setLoading(true);
    axios
      .put(
        "https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/products",
        {
          _id: mainProduct.mainProductId,
          data: {
            _id: mainProduct.mainProductId,
            vendorDetails: mainProduct.vendorDetails,
          },
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        console.log("response", response);
        setproductIdModel(false);
        setUpdate(update + 1);
      })
      .catch((err) => {
        console.error("Error updating main product:", err);
        setError("Error updating main product. Please try again later.");
      })
      .finally(() => setLoading(false));
  };


  const deleteProduct = (productId:any) => {
    setLoading(true);
    axios
      .put(
        "https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/products",
        {
          _id:productId,
          data: {
            _id:productId,
            vendorDetails:null,
          },
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        console.log("response", response);
        setUpdate(update + 1);

        Swal.fire({
            title: "Success",
            text: "Product deleted successfully",
            icon: "success",
            showConfirmButton: false,
            timer: 1500,
            });
         
      })
      .catch((err) => {
        console.error("Error updating main product:", err);
        setError("Error updating main product. Please try again later.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setIsLoading(true);
      setError("");

      console.log("searchTerm", searchTerm);
      axios
        .post(
          "https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/depo/getdepodata",
          {
            page: currentPage,
            limit: limit,
            search: searchTerm, // sending search query
          }
        )
        .then((response) => {
          console.log("response", JSON.parse(response.data.body));
          console.log("response", JSON.parse(response.data.body).results);
          // console.log("response",  response);
          const body = JSON.parse(response.data.body);
          setProducts(body.results);
          setTotalPages(body.totalPages);
          setTotalCount(body.totalCount);
        })
        .catch((err) => {
          console.error("Error fetching data:", err);
          setError("Error fetching data. Please try again later.");
        })
        .finally(() => setIsLoading(false));
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [currentPage, searchTerm,update]);

  return (
    <main className="drawer-content">
      <div className="flex flex-col w-screen sm:w-full p-10">
        <div className="flex flex-row w-full justify-between my-10">
          <h2 className="card-title text-4xl">
            Depo Data ({totalCount} products)
          </h2>
          <label className="input shadow-sm flex items-center gap-2">
            <FaSearch className="text-primary" />
            <input
              type="text"
              className="grow"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => {
                setCurrentPage(1); // reset to page 1 when search changes
                setSearchTerm(e.target.value);
              }}
            />
          </label>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-center">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="text-center py-6">
            <svg
              className="animate-spin h-8 w-8 text-gray-600 mx-auto"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.372 0 0 5.372 0 12h4z"
              ></path>
            </svg>
            <p className="mt-2 text-gray-600">Loading...</p>
          </div>
        ) : (
          <>
            {products.length > 0 ? (
              <section className="card col-span-12 overflow-hidden bg-base-100 shadow-sm xl:col-span-12">
                <div className="overflow-x-auto">
                  <table className="table w-full">
                    <thead>
                      <tr className="bg-gray-200 border-b">
                        <th className="px-4 py-3 text-left">Card No</th>
                        <th className="px-4 py-3 text-left">Barcode</th>
                        <th className="px-4 py-3 text-left">Name</th>
                        <th className="px-4 py-3 text-left">Stock</th>
                        <th className="px-4 py-3 text-left">Price</th>
                        <th className="px-4 py-3 text-left">*</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3">{product.cardNo}</td>
                          <td className="px-4 py-3">{product.barcode}</td>
                          <td className="px-4 py-3">{product.name}</td>
                          <td className="px-4 py-3">
                            {product.stock ? "Yes" : "No"}
                          </td>
                          <td className="px-4 py-3">د.ع {product.price}</td>
                          <td className="flex space-x-1 px-4 py-3">
                            {product.productDetails &&
                              product.productDetails.length > 0 && (
                                <button
                                  className="btn btn-success btn-xs"
                                  onClick={() => {
                                    // open product details modal by setting the selected product
                                    setSelectedProduct(product.productDetails);
                                  }}
                                >
                                  {product.productDetails.length}
                                </button>
                              )}

                            <>
                              <a
                                className="btn btn-primary btn-xs"
                                onClick={() => {
                                  if (
                                    !product.mainPoduct ||
                                    product.mainPoduct.length === 0
                                  ) {
                                    setproductIdModel(true);
                                    setMainProduct({
                                      ...mainProduct,
                                      mainProductId: "",
                                      vendorDetails: {
                                        ...mainProduct.vendorDetails,
                                        vendorName: "طريق الشمس",
                                        productName: product.name,
                                        cardNo: product.cardNo,
                                        barcode: product.barcode,
                                      },
                                    });
                                  } else {
                                    console.log("Product main exists");
                                  }
                                }}
                              >
                                <FaSync />
                              </a>
                            </>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    {selectedProduct.length > 0 && (
                      <tr>
                        <td colSpan={6}>
                          <dialog open className="modal ">
                            <div className="modal-box">
                              <h3 className="font-bold text-lg">
                                Product Details 
                              </h3>
                              <ul className="mt-4">
                             
                                    <li
                               
                                      className="flex justify-between items-center py-2 border-b"
                                    >
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-4 py-2 text-left">Title</th>
                                                <th className="px-4 py-2 text-left">Value</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">

                                        {selectedProduct.map(
                                  (detail: any, idx: number) => (

                                            <tr key = {idx}>
                                                <td className="px-4 py-2 whitespace-nowrap">
                                                    <div className="text-sm font-medium text-gray-900">{detail.nameEn}</div>
                                                </td>
                                                <td className="px-4 py-2 whitespace-nowrap">
                                                <button
            className="btn btn-error btn-xs"
            onClick={() => {

                deleteProduct(detail._id);
              const updatedDetails = selectedProduct.filter(
                (_: any, i: number) => i !== idx
              );
                setSelectedProduct(updatedDetails);
                
              // update modal state accordingly
            }}
          >
            Delete
          </button>                                                </td>
                                            </tr>  )
                                )}
                                        </tbody>
                                    </table>
                                 
                                    </li>
                                
                              </ul>
                              <div className="modal-action">
                                <button
                                  className="btn"
                                  onClick={() => setSelectedProduct([])}
                                >
                                  Close
                                </button>
                              </div>
                            </div>
                          </dialog>
                        </td>
                      </tr>
                    )}
                  </table>
                </div>
              </section>
            ) : (
              <p className="text-center py-6 text-gray-600">
                No products found.
              </p>
            )}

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
          </>
        )}
      </div>

      {productIdModel && (
        <dialog id="my_modal_1" className="modal" open>
          <div className="modal-box  ">
            <div className=" ">
              <div className="flex flex-row w-full   justify-between   ">
                <div>
                  <h2 className="card-title">
                    <a className="link-hover link text-xl">
                      Enter the Product ID{" "}
                    </a>
                  </h2>
                </div>
              </div>
              <div className="flex flex-col space-y-10">
                <div className="w-full     ">
                  <div className=" p-2 py-5 m-2 flex-col w-full  rounded-md   border-emerald-700 ">
                    <div className="flex  space-y-5  flex-col w-full   ">
                      <div className="grid grid-cols-1 sm:grid-cols-1   w-full">
                        <div className="flex-col w-full space-y-2 ">
                          <input
                            type="text"
                            placeholder="Type here"
                            className="input input-bordered w-full max-w-lg "
                            value={mainProduct?.mainProductId}
                            onChange={(e) =>
                              setMainProduct({
                                ...mainProduct,
                                mainProductId: e.target.value,
                              })
                            }
                          />{" "}
                        </div>
                      </div>

                      <div className="flex  w-full justify-between space-x-2 ">
                        <div className="w-full">
                          <button
                            onClick={() => setproductIdModel(false)}
                            className="btn   btn-outline w-full  "
                            disabled={loading}
                          >
                            Cancel
                          </button>{" "}
                        </div>
                        <div className="w-full">
                          <button
                            onClick={() => updateMainProduct()}
                            className="btn   btn-primary w-full "
                            disabled={loading}
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </main>
  );
}
