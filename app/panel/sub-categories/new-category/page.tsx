"use client";
import Link from "next/link";
import React, { useState } from "react";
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
import { buildApiUrl } from "@/app/lib/api";
 const Page = () => {
  const [category, setCategory] = useState<any>();
  const [image, setImage] = useState<File | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleHoverImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

  
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    setFile(file);
    console.log("Logo:", file);
    if (file) {
      var FileDateString = "images/categories" + Date.now().toString() + "_" + file.name;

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
        setCategory({ ...category, hoverImg: result.key });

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


  
  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    setFile(file);
    console.log("Logo:", file);
    if (file) {
      var FileDateString = "images/categories" + Date.now().toString() + "_" + file.name;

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
        setCategory({ ...category, img: result.key });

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
    console.log("customer", category);
    try {
      try {
        const response = await axios.post(
          buildApiUrl("/category"),
          category,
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
            text: "Item created successfully",
            icon: "success",
            confirmButtonText: "Ok",
          }).then((result) => {
            if (result.isConfirmed) {
              window.location.href = "/panel/categories";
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

  if (loading) {
    <div className="flex w-full h-screen justify-center items-center  "><span className="loading loading-ring loading-lg text-primary "></span></div>
  
  }
  

  return (
    <>

                  

      <main className="drawer-content">
        <div className="flex flex-col  w-full px-4 py-6 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between my-6 sm:my-10 ">
            <div>
              <h2 className="card-title">
                <a className="link-hover link text-4xl">New Category</a>
              </h2>
            </div>
          </div>
          <div className="flex flex-col space-y-10">
            <div className=" ">
              <div className="sm:card-body flex-col  ">
                <div className="flex  space-y-10 flex-col w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                      Title (Ar)
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={category?.title}
                        onChange={(e) =>
                          setCategory({ ...category, nameAr: e.target.value })
                        }
                      />{" "}
                    </div>
               

             
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                      Title (En)
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={category?.title}
                        onChange={(e) =>
                          setCategory({ ...category, nameEn: e.target.value })
                        }
                      />{" "}
                    </div>
               

             
                  </div>


                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                        Images
                      </h2>
                      <input
                        type="file"
                        disabled={loading}
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        onChange={handleImageChange}
                      />{" "}
                    </div>

                 
                  </div>


                  <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg font-normal">
                        
                       Hover Images
                      </h2>
                      <input
                        type="file"
                        disabled={loading}
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        onChange={handleHoverImageChange}
                      />{" "}
                    </div>

                 
                  </div>
                </div>
              </div>
            </div>

            <div className="flex  flex-col sm:flex-row  justify-end  space-y-5 sm:space-y-0 sm:space-x-5">
              <Link
                href={"/panel/sliders"}
                className="btn btn-outline w-full sm:btn-wide "
              >
                Cancels
              </Link>
              <button
                onClick={() => savehandler()}
                className="btn btn-primary w-full sm:btn-wide" disabled={loading}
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
