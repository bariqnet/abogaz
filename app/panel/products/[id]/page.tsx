"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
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


  const {id} = useParams();

  const [product, setProduct] = useState<Product>({
    title: "",
    subtitleEn: "",
    subtitleAr: "",
    guaranteeCount: 0,
    depotCount: 0,
    buyPrice: "",
    price: "",
    priceBeforeDiscount: "",
    proPrice: "",
    proPlusPrice: "",
    descriptionEn: "",
    descriptionAr: "",
    instructionEn: "",
    instructionAr: "",
    activeIngredientsEn: "",
    activeIngredientsAr: "",
    catId: "",
    subCatId: "",
    brandId: "",
    supplierId: "66ddd85b60991c600aafb49a",
    img: [],
    isActive: false,
    depoStatus: false,
    stock: 0,
  });
  const [image, setImage] = useState<File | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const [brandsList, setBrandsList] = useState<any[]>([]);
  const [categoriesList, setCategoriesList] = useState<any[]>([]);
  const [subCategoriesList, setSubCategoriesList] = useState<any[]>([]);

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
        setProduct({ ...product!, img: [result.key!] });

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

  var savehandler = async () => {
    console.log("customer", product);
    try {
      try {
        const response = await axios.put(
          "https://cnloyesyeb.execute-api.us-east-1.amazonaws.com/dev/products",
          {"_id": id,"data": product},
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
          "https://cnloyesyeb.execute-api.us-east-1.amazonaws.com/dev/products/getproducts",
          {
            id: id,
          },
         
        )
        .then((response) => {

          console.log("productx", id);
          console.log("productx", response.data);
          setProduct(response.data.body[0]);
        });
    }
  } , [id]);



  useEffect(() => {
    axios
      .post(
        "https://cnloyesyeb.execute-api.us-east-1.amazonaws.com/dev/brands/getbrands",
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
        "https://cnloyesyeb.execute-api.us-east-1.amazonaws.com/dev/categories/getcategories",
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
    console.log("product.catId", product.catId);  
    console.log("categoriesList",   categoriesList.filter((cat) => cat._id === product.catId)[0]
    ?.subCategories);
    setSubCategoriesList(
      categoriesList.filter((cat) => cat._id === product.catId)[0]
        ?.subCategories
    );
  }, [product.catId]);

  if (loading) {
    <div className="flex w-full h-screen justify-center items-center  ">
      <span className="loading loading-ring loading-lg text-primary "></span>
    </div>;
  }

  return (
    <>
      <main className="drawer-content">
        <div className="flex flex-col  w-screen sm:w-full p-10">
          <div className="flex flex-row w-full   justify-between  my-10 ">
            <div>
              <h2 className="card-title">
                <a className="link-hover link text-4xl">New Product </a>
              </h2>
            </div>
          </div>
          <div className="flex flex-col space-y-10">
            <div className=" ">
              <div className="sm:card-body flex-col  ">
                <div className="flex  space-y-10 flex-col w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex-col w-full space-y-2  col-span-2">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                        Title
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full  "
                        value={product?.title}
                        onChange={(e) =>
                          setProduct({ ...product, title: e.target.value })
                        }
                      />{" "}
                    </div>
                    <div className="flex-col w-full space-y-2   ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
            Sub-Title (En)
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={product?.subtitleEn}
                        onChange={(e) =>
                          setProduct({ ...product, subtitleEn: e.target.value })
                        }
                      />{" "}
                    </div>

                    <div className="flex-col w-full space-y-2   ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
            Sub-Title (Ar)
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={product?.subtitleAr}
                        onChange={(e) =>
                          setProduct({ ...product, subtitleAr: e.target.value })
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
                        Price
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={product?.price}
                        onChange={(e) =>
                          setProduct({ ...product, price: e.target.value })
                        }
                      />{" "}
                    </div>

                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                        Pharmacy Price
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={product?.proPrice}
                        onChange={(e) =>
                          setProduct({ ...product, proPrice: e.target.value })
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
                        <option   value="">
                          Select Brand
                        </option>
                        {brandsList.map((brand,index:any) => (
                          <option key={index} value={brand._id}>{brand.nameEn}</option>
                        ))}
                      </select>
                 
                    </div>
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                        Category
                      </h2>
                      <select    className="input input-bordered w-full max-w-lg"
                        value={product?.catId}
                        onChange={(e) =>
                          setProduct({ ...product, catId: e.target.value })
                        } >
                          <option   value="">Select Category</option>
                        {categoriesList.map((cat,index:any) => (
                          <option key={index} value={cat._id}>{cat.nameEn}</option>
                        ))}
                        </select>
                      
      
                    </div>
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                        Sub-category
                      </h2>
                      <select    className="input input-bordered w-full max-w-lg"
                        value={product?.subCatId}
                        onChange={(e) =>
                          setProduct({ ...product, subCatId: e.target.value })
                        } >
                          <option   value="">Select Sub-category</option>
                        {subCategoriesList?.map((cat,index:any) => (
                          <option key={index} value={cat._id}>{cat.nameEn}</option>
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
                    <div className="divider col-span-2"></div>

                    <div className="flex-col w-full space-y-2 ">
                    <h2 className="card-title text-lg">
                      <FaRegUser />
                      Description (En)
                    </h2>
 <textarea className=" h-40 input input-bordered w-full max-w-lg  "
                        value={product?.descriptionEn}
                        onChange={(e) =>
                          setProduct({ ...product, descriptionEn: e.target.value })
                        }
                      ></textarea>{" "}
                  
                  </div>
                  <div className="flex-col w-full space-y-2 ">
                    <h2 className="card-title text-lg">
                      <FaRegUser />
                      Description (Ar)
                    </h2>
 <textarea className=" h-40 input input-bordered w-full max-w-lg  "
                        value={product?.descriptionAr}
                        onChange={(e) =>
                          setProduct({ ...product, descriptionAr: e.target.value })
                        }
                      ></textarea>{" "}
                  
                  </div>
               
                  <div className="divider col-span-2"></div>

             
                  <div className="flex-col w-full space-y-2 ">
                    <h2 className="card-title text-lg">
                      <FaRegUser />
                      Active ingredients (En)
                    </h2>

                  
                    <textarea className=" h-40 input input-bordered w-full max-w-lg "
                        value={product?.activeIngredientsEn}
                        onChange={(e) =>
                          setProduct({ ...product, activeIngredientsEn: e.target.value })
                        }
                      ></textarea>{" "}
                  </div>

                  <div className="flex-col w-full space-y-2 ">
                    <h2 className="card-title text-lg">
                      <FaRegUser />
                      Active ingredients (Ar)
                    </h2>

                  
                    <textarea className=" h-40 input input-bordered w-full  max-w-lg "
                        value={product?.activeIngredientsAr}
                        onChange={(e) =>
                          setProduct({ ...product, activeIngredientsAr: e.target.value })
                        }
                      ></textarea>{" "}
                  </div>

                  <div className="divider col-span-2"></div>
                  <div className="flex-col w-full space-y-2  max-w-lg ">
                    <h2 className="card-title text-lg">
                      <FaRegUser />
                      Instruction (En)
                    </h2>

<textarea className="    input input-bordered w-full  h-40"
                        value={product?.instructionEn}
                        onChange={(e) =>
                          setProduct({ ...product, instructionEn: e.target.value })
                        }
                      ></textarea>{" "}
               
                  </div>
                  <div className="flex-col w-full space-y-2 max-w-lg ">
                    <h2 className="card-title text-lg">
                      <FaRegUser />
                      Instruction (Ar)
                    </h2>

<textarea className="   input input-bordered w-full  h-40"
                        value={product?.instructionAr}
                        onChange={(e) =>
                          setProduct({ ...product, instructionAr: e.target.value })
                        }
                      ></textarea>{" "}
               
                  </div>   </div>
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
                onClick={() => savehandler()}
                className="btn btn-primary w-full sm:btn-wide"
                disabled={loading}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Page;
