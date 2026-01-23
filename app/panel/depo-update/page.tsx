'use client';   
import React, { useRef, useState } from 'react';
import { FaRegUser } from 'react-icons/fa';
import { uploadData } from "aws-amplify/storage";
import Swal from 'sweetalert2';


const Page = () => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState('');
const [loading, setLoading] = useState(false);
     const [file, setFile] = useState<File | null>(null);
   
      const handleImageChange = async (
        event: React.ChangeEvent<HTMLInputElement>
      ) => {
        setLoading(true);
        const file = event.target.files && event.target.files[0];
        setFile(file);
        console.log("Logo:", file);
        if (file) {
          var FileDateString =
            "depo/products/" + Date.now().toString() + "_" + file.name;
    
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
            Swal.fire({
                title: "Success",
                text: "Image uploaded successfully",
                icon: "success",
                confirmButtonText: "OK",
                });
            setMessage("Image uploaded successfully");
            if (fileInputRef.current) {
              fileInputRef.current.value = '';
            }
            setFile(null);
     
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


    return (
        			<main className="drawer-content">
				<div className="flex flex-col w-full px-4 py-6 sm:px-6 lg:px-10"></div>
            <div className="mt-40 flex flex-col w-full space-y-2 justify-center items-center">
                <h2 className="card-title text-lg">
                    Choose Your File To Upload
                </h2>
                <input
                    disabled={loading}
                    type="file"
                    placeholder="Type here"
                    className="input input-bordered w-full max-w-lg"
                    onChange={handleImageChange}
                    ref={fileInputRef}
                />
                {loading && (
                    <div className="flex items-center space-x-2 mt-4">
                        <svg className="animate-spin h-6 w-6 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                        </svg>
                        <span>Uploading...</span>
                    </div>
                )}
            </div>
  
        </main>
    );
};

export default Page;