"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  FaRegUser,
} from "react-icons/fa";
import { Editor } from "@tinymce/tinymce-react";

import { uploadData } from "aws-amplify/storage";
import Swal from "sweetalert2";
import axios from "axios";
import User from "@/models/User";
import { buildApiUrl } from "@/app/lib/api";

const Page = () => {
  const params = useParams();
  const id = params.id;
  const [brand, setBrand] = useState<any>({});
  const [image, setImage] = useState<File | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  // load brand details on mount if editing
  useEffect(() => {
    if (id) {
      setLoading(true);
      console.log('brand id',id);
      axios
        .post(
          buildApiUrl('/brands/getbrands'),{
            id:id
          }
        )
        .then((response) => {
          console.log("brand", response.data.body[0]);  
          setBrand(response.data.body[0]);
          setLoading(false);
        })
        .catch((error) => {
          console.error(error);
          Swal.fire({
            title: "Error",
            text: "Failed to load brand details",
            icon: "error",
            confirmButtonText: "Ok",
          });
          setLoading(false);
        });
    }
  }, [id]);

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    setFile(file);
    console.log("Logo:", file);
    if (file) {
      const FileDateString =
        "images/brands" + Date.now().toString() + "_" + file.name;

      try {
        const result = await uploadData({
          key: FileDateString,

          data: file,

          options: {
            accessLevel: "guest",
          },
        }).result;

        console.log("Succeeded: ", result);
        setBrand({ ...brand, img: result.key });
      } catch (error) {
        console.error("Error : ", error);
      } finally {
        setLoading(false);
      }
    } else {
      console.log("Failed uploading");
      setLoading(false);
    }
  };

  const saveHandler = async () => {
    console.log("brand", brand);
    setLoading(true);
    try {
      // Using PUT for updating the brand
      const response = await axios.put(
        buildApiUrl('/brands/'),
        {_id:id,data:brand},
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log(response.data);
      if (response.data.statusCode && response.data.statusCode !== 200) {
        Swal.fire({
          title: "Error",
          text: "An error occurred",
          icon: "error",
          confirmButtonText: "Ok",
        });
      } else {
        Swal.fire({
          title: "Success",
          text: "Item updated successfully",
          icon: "success",
          confirmButtonText: "Ok",
        }).then((result) => {
          if (result.isConfirmed) {
            window.location.href = "/panel/brands";
          }
        });
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Error",
        text: "An error occurred",
        icon: "error",
        confirmButtonText: "Ok",
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex w-full h-screen justify-center items-center">
        <span className="loading loading-ring loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <>
      <main className="drawer-content">
        <div className="flex flex-col w-full px-4 py-6 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between my-6 sm:my-10">
            <div>
              <h2 className="card-title">
                <a className="link-hover link text-4xl">Edit Brand</a>
              </h2>
            </div>
          </div>
          <div className="flex flex-col space-y-10">
            <div>
              <div className="sm:card-body flex-col">
                <div className="flex space-y-10 flex-col w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex-col w-full space-y-2">
                      <h2 className="card-title text-lg">
                        <FaRegUser /> Title (Ar)
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={brand?.nameAr || ""}
                        onChange={(e) =>
                          setBrand({ ...brand, nameAr: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex-col w-full space-y-2">
                      <h2 className="card-title text-lg">
                        <FaRegUser /> Title (En)
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={brand?.nameEn || ""}
                        onChange={(e) =>
                          setBrand({ ...brand, nameEn: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex-col w-full space-y-2">
                      <h2 className="card-title text-lg">
                        <FaRegUser /> Images
                      </h2>
                      <input
                        type="file"
                        disabled={loading}
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        onChange={handleImageChange}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-end space-y-5 sm:space-y-0 sm:space-x-5">
              <Link
                href={"/panel/brands"}
                className="btn btn-outline w-full sm:btn-wide"
              >
                Cancel
              </Link>
              <button
                onClick={saveHandler}
                className="btn btn-primary w-full sm:btn-wide"
                disabled={loading}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Page;
