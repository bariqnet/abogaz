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
import Blog from "@/models/blog";
const Page = () => {
  const [blog, setBlog] = useState<any>({
    title: "",
    category: "",
    location: "",
    type: "full time",
    desc: "",
    text: "",
  });
  const [image, setImage] = useState<File | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

 


  var savehandler = async () => {
    console.log("customer", blog);
    try {
      try {
        const response = await axios.post(
          buildApiUrl("/career"),
          blog,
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
              window.location.href = "/panel/career";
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
                <a className="link-hover link text-4xl">New Job </a>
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
                      Title
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={blog?.title}
                        onChange={(e) =>
                          setBlog({ ...blog, title: e.target.value })
                        }
                      />{" "}
                    </div>
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                      Category
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={blog?.category}
                        onChange={(e) =>
                          setBlog({ ...blog, category: e.target.value })
                        }
                      />{" "}
                    </div>

                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                      Type
                      </h2>
                      <select onChange={(e)=>{
                        setBlog({ ...blog, type: e.target.value })
                      }}
                                              className="input input-bordered w-full max-w-lg"
>
                      <option  value="full time">Full Time</option>
                      <option value="part time">Part Time</option>
                      </select>
                  
                    </div>

                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                      Location
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={blog?.location}
                        onChange={(e) =>
                          setBlog({ ...blog, location: e.target.value })
                        }
                      />{" "}
                    </div>

             
                  </div>
                  <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                      Description
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full "
                        value={blog?.desc}
                        onChange={(e) =>
                          setBlog({ ...blog, desc: e.target.value })
                        }
                      />{" "}
                    </div>
                  
                  <div className="flex-col w-full space-y-2 ">
                    <h2 className="card-title text-lg">
                      <FaRegUser />
                      Details
                    </h2>
               
                    <Editor
                    apiKey="y4ouz326d98u33htbiktyn57uea9gqdog5b12it7hmnf9ubz"
                    init={{
                      plugins:
                        "anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount",
                      toolbar:
                        "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat",
                    }}
                    initialValue=""
                    onChange={(e) => {
                      setBlog({ ...blog, text: e.target.getContent() });
                    }}
                  />
                  </div>
                
                
                </div>
              </div>
            </div>

            <div className="flex  flex-col sm:flex-row  justify-end  space-y-5 sm:space-y-0 sm:space-x-5">
              <Link
                href={"/panel/blogs"}
                className="btn btn-outline w-full sm:btn-wide "
              >
                Cancels
              </Link>
              <button
                onClick={() => savehandler()}
                className="btn btn-primary w-full sm:btn-wide"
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
