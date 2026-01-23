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
  const [user, setUser] = useState<User>({
    type: "consultant"
  });
  const [image, setImage] = useState<File | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    setFile(file);
    console.log("Logo:", file);
    if (file) {
      var FileDateString = "images/" + Date.now().toString() + "_" + file.name;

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
        setUser({ ...user, imgUrl: result.key });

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

  const handleFileChange = async (
    
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    setFile(file);
    console.log("Logo:", file);
    if (file) {
      var FileDateString = "pdfs/" + Date.now().toString() + "_" + file.name;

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
        setUser({ ...user, videoUrl: result.key });

        setLoading(false);
      } catch (error) {
        console.log("Error : ", error);
        setLoading(false);
      }
    } else {
      console.log("Failed uploading");
    }
  };

  var saveContainer = async () => {
    console.log("customer", user);
    try {
      try {
        const response = await axios.post(
          buildApiUrl("/users"),
          user,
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
            text: "Container created",
            icon: "success",
            confirmButtonText: "Ok",
          }).then((result) => {
            if (result.isConfirmed) {
              window.location.href = "/panel/consultants";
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
 
  

  return (
    <>

{loading && (<div className="absolute bg-black z-50 opacity-60 flex w-full h-screen justify-center items-center  "><span className="loading loading-ring loading-lg text-primary "></span></div>
)}
      <main className="drawer-content">
        <div className="flex flex-col  w-full px-4 py-6 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between my-6 sm:my-10 ">
            <div>
              <h2 className="card-title">
                <a className="link-hover link text-4xl">Create Consultant {loading? "Loading" : "xx"}
</a>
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
                        Adı - Soyadı
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={user?.fullName}
                        onChange={(e) =>
                          setUser({ ...user, fullName: e.target.value })
                        }
                      />{" "}
                    </div>
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                        E-post
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={user?.email}
                        onChange={(e) =>
                          setUser({ ...user, email: e.target.value })
                        }
                      />{" "}
                    </div>

                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                        Şifre
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={user?.password}
                        onChange={(e) =>
                          setUser({ ...user, password: e.target.value })
                        }
                      />{" "}
                    </div>

                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegEnvelope />
                        Unvan
                      </h2>

                      <select
                        className="select select-bordered w-full max-w-lg"
                        defaultValue="Select"
                        value={user?.title}
                        onChange={(e) =>
                          setUser({ ...user, title: e.target.value })
                        }
                      >
                        <option>Select</option>
                        <option value="Ergoterapist">Ergoterapist</option>
                        <option value="Psikolog">Psikolog</option>
                        <option value="Psikolojik Danışman">
                          Psikolojik Danışman
                        </option>
                        <option value="Klinik Psikolog">Klinik Psikolog</option>
                        <option value="Çocuk Gelişim Uzmanı">
                          Çocuk Gelişim Uzmanı
                        </option>
                        <option value="Aile Danışmanı">Aile Danışmanı</option>
                        <option value="Dil ve Konuşma Terapisti">
                          Dil ve Konuşma Terapisti
                        </option>
                        <option value="Emzirme Danışmanı">
                          Emzirme Danışmanı
                        </option>
                        <option value="Ebe/Doula">Ebe/Doula</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex-col w-full space-y-2 ">
                    <h2 className="card-title text-lg">
                      <FaRegUser />
                      Detaylar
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
                      setUser({ ...user, desc: e.target.getContent() });
                    }}
                  />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                        Fotoğraf
                      </h2>
                      <input
                        type="file"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        onChange={handleImageChange}
                      />{" "}
                    </div>

                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg">
                        <FaRegUser />
                        Video
                      </h2>
                      <input
                        type="file"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        onChange={handleFileChange}
                      />{" "}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex  flex-col sm:flex-row  justify-end  space-y-5 sm:space-y-0 sm:space-x-5">
              <Link
                href={"/panel/containers"}
                className="btn btn-outline w-full sm:btn-wide "
              >
                Cancels
              </Link>
              <button
                onClick={() => saveContainer()}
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
