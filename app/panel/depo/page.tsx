"use client";
import axios from "axios";
import { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";

export default function ProductsPage() {
    const [products, setProducts] = useState([
        {
            cardNo: "",
            barcode: "",
            name: "",
            stock: false,
            price: 0,
        },
    ]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const limit = 100;

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            setIsLoading(true);
            setError("");
            axios
                .post("https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/depo/getdepodata", {
                    page: currentPage,
                    limit: limit,
                    search: searchTerm, // sending search query
                })
                .then((response) => {
                    const body = JSON.parse(response.data.body);
                    setProducts(body.data);
                    setTotalPages(body.totalPages);
                })
                .catch((err) => {
                    console.error("Error fetching data:", err);
                    setError("Error fetching data. Please try again later.");
                })
                .finally(() => setIsLoading(false));
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [currentPage, searchTerm]);

    return (
        <main className="drawer-content">
            <div className="flex flex-col w-screen sm:w-full p-10">
                <div className="flex flex-row w-full justify-between my-10">
                    <h2 className="card-title text-4xl">
                        Depo Data ({products.length})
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
                                                </tr>
                                            ))}
                                        </tbody>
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
        </main>
    );
}
