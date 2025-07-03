"use client";
import Link from "next/link";
import React, { use, useEffect, useState } from "react";
import {
  FaBox,
  FaEllipsisV,
  FaGlobe,
  FaMapMarked,
  FaMapPin,
  FaPhone,
  FaPhoneAlt,
  FaPlus,
  FaRegAddressBook,
  FaRegAddressCard,
  FaRegBookmark,
  FaRegEnvelope,
  FaRegMap,
  FaRegTrashAlt,
  FaRegUser,
  FaSearch,
  FaSuitcase,
  FaUser,
  FaUserAlt,
} from "react-icons/fa";
import { Editor } from "@tinymce/tinymce-react";

import { uploadData } from "aws-amplify/storage";

import Swal from "sweetalert2";
import axios from "axios";
import User from "@/models/User";
import Product from "@/models/product";
import { useParams } from "next/navigation";
const Page = () => {
  const { id } = useParams();

  const [product, setProduct] = useState<Product>({
    nameEn: "",
    nameAr: "",
    subtitleEn: "",
    subtitleAr: "",
    guaranteeCount: 0,
    depotCount: 0,
    buyPrice: "",
    Priceb2b: 0,
    Priceb2c: 0,
    priceBeforeDiscount: "",
    proPrice: "",
    proPlusPrice: "",
    descEn: "",
    descAr: "",
    instructionEn: "",
    instructionAr: "",
    activeIngredientsEn: "",
    activeIngredientsAr: "",
    catId: "",
    vendorId: "",
    subCatId: "",
    brandId: "",
    supplierId: "",
    img: [],
    isActive: false,
    depoStatus: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    stock: 0,
    specialoffer: false,
    bestseller: false,
    sku: "",

  });
  const [image, setImage] = useState<File | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const [vendorsList, setVendorsList] = useState<any[]>([]);
  const [brandsList, setBrandsList] = useState<any[]>([]);
  const [categoriesList, setCategoriesList] = useState<any[]>([]);
  const [subCategoriesList, setSubCategoriesList] = useState<any[]>([]);
  const [thirdSubCategoriesList, setThirdSubCategoriesList] = useState<any[]>(
    []
  );

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    setFile(file);
    console.log("Logo:", file);
    if (file) {
      var FileDateString =
        "images/products/" + Date.now().toString() + "_" + file.name;

      try {
        const result = await uploadData({
          key: FileDateString,

          data: file,

          options: {
            accessLevel: "guest", // defaults to `guest` but can be 'private' | 'protected' | 'guest'

            //   onProgress // Optional progress callback.
          },
        }).result;

        console.log("Succeeded: ", result);
        setProduct({ ...product, img: [...(product.img ?? []), result.key] });

        setLoading(false);
      } catch (error) {
        console.log("Error : ", error);
        setLoading(false);
      }
    } else {
      console.log("Failed uploading");
      setLoading(false);
    }
  };

  var deletehandler = async () => {
    console.log("customer", product);

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await axios.put(
            "https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/products",
            { _id: id, data: {_id:product._id,isActive:false} },
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );
          console.log(response.data);
          if (response.data.statusCode !== 200) {
            Swal.fire({
              title: "Error",
              text: "An error occured",
              icon: "error",
              confirmButtonText: "Ok",
            });
            return;
          } else {
            Swal.fire({
              title: "Success",
              text: "Product created",
              icon: "success",
              confirmButtonText: "Ok",
            }).then((result) => {
              if (result.isConfirmed) {
                window.location.href = "/panel/products";
              }
            });
          }
        } catch (error) {
          console.error(error);
          console.log(error);
        }
      }
    });
  };

  var savehandler = async () => {
    console.log("customer", product);
    try {
      try {
        const response = await axios.put(
          "https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/products",
          { _id: id, data: product },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        console.log(response.data);
        if (response.data.statusCode !== 200) {
          Swal.fire({
            title: "Error",
            text: "An error occured",
            icon: "error",
            confirmButtonText: "Ok",
          });
          return;
        } else {
          Swal.fire({
            title: "Success",
            text: "Product created",
            icon: "success",
            confirmButtonText: "Ok",
          }).then((result) => {
            if (result.isConfirmed) {
              window.location.href = "/panel/products";
            }
          });
        }
      } catch (error) {
        console.error(error);
        console.log(error);
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "An error occured",
        icon: "error",
        confirmButtonText: "Ok",
      });
    }
  };

  useEffect(() => {
    if (id) {
      axios
        .post(
          "https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/products/getproducts",
          {
            id: id,
          }
        )
        .then((response) => {
          console.log("productx", id);
          console.log("productx", response.data);
          setProduct((JSON.parse(response.data.body).results)[0]);
        });
    }
  }, [id]);

  useEffect(() => {
    axios
      .post(
        "https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/brands/getbrands",
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        console.log("brands", response.data.body);
        setBrandsList(response.data.body);
      });
  }, []);

  useEffect(() => {
    axios
      .post(
        "https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/category/getcategories",
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        console.log("categories", response.data.body);
        setCategoriesList(response.data.body);
      });
  }, []);

  useEffect(() => {
    axios
      .post(
        "https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/vendors/getvendors",
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        console.log("vendors",JSON.parse( response.data.body).results);
        setVendorsList(JSON.parse( response.data.body).results);
      });
  }, []);


  useEffect(() => {
    console.log("product.catId", product.catId);
    console.log(
      "categoriesList",
      categoriesList.filter((cat) => cat._id === product.catId)[0]
        ?.subCategories
    );
    setSubCategoriesList(
      categoriesList.filter((cat) => cat._id === product.catId)[0]
        ?.subCategories
    );
  }, [product.catId]);

  useEffect(() => {
    if (subCategoriesList) {
      console.log("product.catId", product.catId);
      console.log(
        "categoriesList",
        subCategoriesList.filter((cat) => cat._id === product.subCatId)[0]
          ?.thirdsubcategories
      );
      setThirdSubCategoriesList(
        subCategoriesList.filter((cat) => cat._id === product.subCatId)[0]
          ?.thirdsubcategories
      );
    }
  }, [product.subCatId]);

  if (loading) {
    <div className="flex w-full h-screen justify-center items-center  ">
      <span className="loading loading-ring loading-lg text-primary "></span>
    </div>;
  }

  return (
    <>
      <main className="drawer-content">
        <div className="grid  grid-cols-4 gap-4 flex-row w-full">
          <div className="flex flex-col  w-screen sm:w-full p-10 col-span-3">
            <div className="flex flex-row w-full   justify-between  my-10 ">
              <div>
                <h2 className="card-title">
                  <a className="link-hover link text-2xl">
                    {product?.nameEn} - {product?.nameAr}{" "}
                  </a>
                </h2>
              </div>
            </div>
 

            <div className="flex flex-col space-y-10">
              <div className=" ">
                <div className="sm:card-body flex-col  ">
                  <div className="flex  space-y-10 flex-col w-full">
                      <div className="flex w-full  justify-end items-end ">
         <div className="flex-col w-full space-y-2 items-end justify-end">
                      <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="checkbox"
                        checked={product.specialoffer || false}
                        onChange={(e) =>
                        setProduct({ ...product, specialoffer: e.target.checked })
                        }
                      />
                      <span className="ml-2">Special Offer</span>
                      </label>
                    </div>
                    <div className="flex-col w-full space-y-2">
                      <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="checkbox"
                        checked={product.bestseller || false}
                        onChange={(e) =>
                        setProduct({ ...product, bestseller: e.target.checked })
                        }
                      />
                      <span className="ml-2">Best Seller</span>
                      </label>
                    </div>

              </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex-col w-full space-y-2   ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                          Title (En)
                        </h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          className="input input-bordered w-full max-w-lg"
                          value={product?.nameEn}
                          onChange={(e) =>
                            setProduct({ ...product, nameEn: e.target.value })
                          }
                        />{" "}
                      </div>

                      <div className="flex-col w-full space-y-2   ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                          Title (Ar)
                        </h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          className="input input-bordered w-full max-w-lg"
                          value={product?.nameAr}
                          onChange={(e) =>
                            setProduct({ ...product, nameAr: e.target.value })
                          }
                        />{" "}
                      </div>

                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                          Buy Price
                        </h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          className="input input-bordered w-full max-w-lg"
                          value={product?.buyPrice}
                          onChange={(e) =>
                            setProduct({ ...product, buyPrice: e.target.value })
                          }
                        />{" "}
                      </div>

                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                          Price B2b
                        </h2>

                         <input
                          type="text"
                          placeholder="Type here"
                          className="input input-bordered w-full max-w-lg"
                          value={product?.Priceb2b}
                          onChange={(e) =>
                            setProduct({ ...product, Priceb2b: parseFloat(e.target.value) })
                          }
                        />{" "}
                      </div>

                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                    Price B2c
                        </h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          className="input input-bordered w-full max-w-lg"
                          value={product?.Priceb2c}
                          onChange={(e) =>
                            setProduct({ ...product, Priceb2c: parseFloat(e.target.value) })
                          }
                        />{" "}
                      </div>

                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                          Stock
                        </h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          className="input input-bordered w-full max-w-lg"
                          value={product?.stock}
                          onChange={(e) =>
                            setProduct({
                              ...product,
                              stock: parseInt(e.target.value),
                            })
                          }
                        />{" "}
                      </div>

                       


                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                          Brand
                        </h2>
                        <select
                          value={product.brandId}
                          onChange={(e) => {
                            setProduct({ ...product, brandId: e.target.value });
                          }}
                          className="input input-bordered w-full max-w-lg"
                          name=""
                          id=""
                        >
                          <option value="">Select Brand</option>
                          {brandsList.map((brand, index: any) => (
                            <option key={index} value={brand._id}>
                              {brand.nameEn}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                          Category
                        </h2>
                        <select
                          className="input input-bordered w-full max-w-lg"
                          value={product?.catId}
                          onChange={(e) =>
                            setProduct({ ...product, catId: e.target.value })
                          }
                        >
                          <option value="">Select Category</option>
                          {categoriesList.map((cat, index: any) => (
                            <option key={index} value={cat._id}>
                              {cat.nameEn}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                          Sub-category
                        </h2>
                        <select
                          className="input input-bordered w-full max-w-lg"
                          value={product?.subCatId}
                          onChange={(e) =>
                            setProduct({ ...product, subCatId: e.target.value })
                          }
                        >
                          <option value="">Select Sub-category</option>
                          {subCategoriesList?.map((cat, index: any) => (
                            <option key={index} value={cat._id}>
                              {cat.nameEn}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                          Third Sub-category
                        </h2>
                        <select
                          className="input input-bordered w-full max-w-lg"
                          value={product?.thirdSubCatId}
                          onChange={(e) =>
                            setProduct({
                              ...product,
                              thirdSubCatId: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Sub-category</option>
                          {thirdSubCategoriesList?.map((cat, index: any) => (
                            <option key={index} value={cat._id}>
                              {cat.nameEn}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                          Images
                        </h2>
                        <input
                          disabled={loading}
                          type="file"
                          placeholder="Type here"
                          className="input input-bordered w-full max-w-lg"
                          onChange={handleImageChange}
                        />{" "}
                      </div>

                        <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                       Vendor
                        </h2>
                        <select
                            className="input input-bordered w-full max-w-lg"
                            value={product?.vendorId}
                            onChange={(e) =>
                              setProduct({
                                ...product,
                                vendorId: e.target.value,
                                vendorDetails: {
                                  ...product.vendorDetails,
                                  vendorName: e.target.options[e.target.selectedIndex].text,
                                },
                              })
                            }
                          >
                          <option value="">Select  Vendor</option>
                          {vendorsList?.map((v, index: any) => (
                            <option key={index} value={v._id}>
                              {v.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="divider col-span-2"></div>

                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                          Description (En)
                        </h2>
                        <textarea
                          className=" h-40 input input-bordered w-full max-w-lg  "
                          value={product?.descEn}
                          onChange={(e) =>
                            setProduct({ ...product, descEn: e.target.value })
                          }
                        ></textarea>{" "}
                      </div>
                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                          Description (Ar)
                        </h2>
                        <textarea
                          className=" h-40 input input-bordered w-full max-w-lg  "
                          value={product?.descAr}
                          onChange={(e) =>
                            setProduct({ ...product, descAr: e.target.value })
                          }
                        ></textarea>{" "}
                      </div>

                      <div className="divider col-span-2"></div>

                    

      <div className="flex-col w-full space-y-2   ">
                        <h2 className="card-title text-lg">
                          <FaRegUser />
                    SKU
                        </h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          className="input input-bordered w-full max-w-lg"
                          value={product?.sku}
                          onChange={(e) =>
                            setProduct({ ...product, sku: e.target.value })
                          }
                        />{" "}
                      </div>

                      
                    </div>
                    {product  && product.vendorDetails && (
                      <div className="flex w-full space-y-2 ">
                    <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg">
                     
                          Vendor Details 
                        </h2>

                        <div className="    sm:grid grid-cols-2 gap-4 space-y-2 items-center">
                        <div className="flex flex-col space-y-2 w-full">
                            <h2 className="card-title text-lg">
             
Name                            </h2> {product.vendorDetails.vendorName}
                         
                          </div>
                          <div className="flex flex-col space-y-2 w-full">
                            <h2 className="card-title text-lg">
                              Card No.
                            </h2>
                            <input
                              type="text"
                              className="input input-bordered w-full"
                              value={product.vendorDetails?.cardNo || ""}
                              onChange={(e) =>
                              setProduct({
                                ...product,
                                vendorDetails: {
                                ...product.vendorDetails,
                                cardNo: e.target.value,
                                },
                              })
                              }
                            />
                         
                          </div>
                          <div className="flex flex-col space-y-2 w-full">
                            <h2 className="card-title text-lg">
                              Barcode
                            </h2>
                            <input
                              type="text"
                              className="input input-bordered w-full"
                              value={product.vendorDetails?.barcode || ""}
                              onChange={(e) =>
                              setProduct({
                                ...product,
                                vendorDetails: {
                                ...product.vendorDetails,
                                barcode: e.target.value,
                                },
                              })
                              }
                            />
                         
                          </div>
                          <div className="flex flex-col space-y-2 w-full">
                            <div>
                              <h2 className="card-title text-lg">
                                Product Name
                              </h2>
                              <input
                                type="text"
                                className="input input-bordered w-full"
                                value={product.vendorDetails?.productName || ""}
                                onChange={(e) =>
                                  setProduct({
                                    ...product,
                                    vendorDetails: {
                                      ...product.vendorDetails,
                                      productName: e.target.value,
                                    },
                                  })
                                }
                              />
                            </div>
                         
                          </div>
                       
                        </div>
                    
                      </div>

                      

                      </div>
                   )}
                  </div>
                </div>
              </div>

              <div className="flex  flex-col sm:flex-row  justify-end  space-y-5 sm:space-y-0 sm:space-x-5">
                <Link
                  href={"/panel/products"}
                  className="btn btn-outline w-full sm:btn-wide "
                >
                  Cancel
                </Link>
                <button
                  onClick={() => deletehandler()}
                  className="btn btn-outline btn-danger   text-red-500  w-full sm:btn-wide"
                  disabled={loading}
                >
                  Delete
                </button>

                <button
                  onClick={() => savehandler()}
                  className="btn btn-primary w-full sm:btn-wide"
                  disabled={loading}
                >
                  Save
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col w-full p-10 items-center space-y-6 bg-base-200 rounded shadow">
            <div className="grid grid-cols-1  gap-4 w-full">
              { product.img && product.img!.length >0 ? product.img?.map((img, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center space-y-2 p-4   rounded "
                >
                  <img
                    src={"https://djd1yxrzsg3j5.cloudfront.net/public/" + img}
                    alt={`Image ${index}`}
                    className="  w-40  rounded shadow-sm"
                  />
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      const updated = [...(product.img ?? [])];
                      updated.splice(index, 1);
                      setProduct({ ...product, img: updated });
                    }}
                  >
                    <FaRegTrashAlt /> Delete
                  </button>
                </div>
              )): 
              ( <div
                  key={product.sku}
                  className="flex flex-col items-center space-y-2 p-4   rounded "
                >
                  <img
                    src={"https://djd1yxrzsg3j5.cloudfront.net/public/" + `vsh/images/${ product.sku}.jpg`}
                    alt={`Image ${product.sku}`}
                    className="  w-40  rounded shadow-sm"
                  />
            
                </div>)}
            </div>
            <label className="btn btn-primary btn-sm mt-4">
              Upload New Image
              <input
                type="file"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>
          </div>
        </div>
      </main>
    </>
  );
};

export default Page;
