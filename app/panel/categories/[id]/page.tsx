"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import {
  FaBox,
  FaBoxOpen,
  FaEdit,
  FaEllipsisV,
  FaGlobe,
  FaInfo,
  FaList,
  FaListOl,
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
  FaTrash,
  FaTrashAlt,
  FaUser,
  FaUserAlt,
  FaXing,
} from "react-icons/fa";
import { Editor } from "@tinymce/tinymce-react";

import { uploadData } from "aws-amplify/storage";

import Swal from "sweetalert2";
import axios from "axios";
import User from "@/models/User";
import { useParams } from "next/navigation";
import { Router } from "next/router";
 const Page = () => {
  const [category, setCategory] = useState<any>();
  const [subList, setSubList] = useState<any>([]);
  const [image, setImage] = useState<File | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [newSubCategory, setNewSubCategory] = useState<any>();
  const [subCategory, setSubCategory] = useState<any>();
  const [openSubcategry, setOpenSubcategry] = useState(false);
  const [openSubcategryUpdate, setOpenSubcategryUpdate] = useState(false);
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  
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
      var FileDateString = "images/categories/" + Date.now().toString() + "_" + file.name;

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

  


  const handleHoverImageChangeSubcategory = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

  
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    setFile(file);
    console.log("Logo:", file);
    if (file) {
      var FileDateString = "images/categories/" + Date.now().toString() + "_" + file.name;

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
        setNewSubCategory({ ...newSubCategory, hoverImg: result.key });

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

  const handleHoverImageChangeSubcategoryUpdate = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

  
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    setFile(file);
    console.log("Logo:", file);
    if (file) {
      var FileDateString = "images/categories/" + Date.now().toString() + "_" + file.name;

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
        setSubCategory({ ...subCategory, hoverImg: result.key });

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
  const handleImageChangeSubcatgoyUpdate = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

  
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    setFile(file);
    console.log("Logo:", file);
    if (file) {
      var FileDateString = "images/categories/" + Date.now().toString() + "_" + file.name;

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
        setNewSubCategory({ ...subCategory, img: result.key });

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


  const handleImageChangeSubcatgoy = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

  
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    setFile(file);
    console.log("Logo:", file);
    if (file) {
      var FileDateString = "images/categories/" + Date.now().toString() + "_" + file.name;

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
        setNewSubCategory({ ...newSubCategory, img: result.key });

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


  useEffect(() => {
    try {
    axios.post("https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/category/getcategories",{id:id}).then((response) => {
      console.log(response.data.body[0]);
      setCategory(response.data.body[0]);
      setSubList(response.data.body[0].subCategories);
      setNewSubCategory({...newSubCategory, catId:response.data.body[0]._id});
      setLoading(false);
    }
    );
    } catch (error) {
      console.error(error);
    }
  }, []);

 var saveSubCategory = async () => {
    console.log("customerx", newSubCategory);
    try {
      try {
        const response = await axios.post(
          "https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/subcategory",
          newSubCategory,
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        console.log(response.data);
        console.log(JSON.parse(response.data['body']));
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

              setSubList([...subList, JSON.parse(response.data['body'])]);
setNewSubCategory({ ...newSubCategory, nameAr: "", nameEn: "", descAr: "", descEn: "" });
setOpenSubcategry(false);            }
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
  }

  var updateSubCategory = async () => {
    console.log(          {"_id": id,"data": subCategory},   
    );
    try {
      try {
        const response = await axios.put(
          "https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/subcategory",
          {"_id": subCategory._id,"data": subCategory},   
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
setOpenSubcategry(false);      
setOpenSubcategryUpdate(false);      }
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
  }


  var savehandler = async () => {
    setLoading(true); 
    console.log("customer", category);
    try {
      try {
        const response = await axios.put(
          "https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/category",
          {"_id": id,"data": category},   
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        console.log(response.data);
        if (response.data.statusCode !== 200) {
          setLoading(false); 

          Swal.fire({
            title: "Error",
            text: "An error occured",
            icon: "error",
            confirmButtonText: "Ok",
          });
          return;
        } else {
          setLoading(false); 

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
        setLoading(false); 

        console.error(error);
        console.log(error);
      }
    } catch (error) {
      setLoading(false); 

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
        <div className="flex flex-col  w-screen sm:w-full p-10">
          <div className="flex flex-row w-full  text-2xl  justify-between  my-5 ">
    
            {category?.nameEn} - {category?.nameAr}
    
          </div>

          <div className=" flex flex-col w-full" >
          <div className="flex flex-col space-y-10 w-full">
            <div className="w-full ">
              <div className="sm:card-body flex-col w-full  ">
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-1 gap-4 w-full">
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg font-normal">
                        
                      Title (Ar)
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg "
                        value={category?.nameAr}
                        onChange={(e) =>
                          setCategory({ ...category, nameAr: e.target.value })
                        }
                      />{" "}
                    </div>
               

             
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg font-normal">
                        
                      Title (En)
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={category?.nameEn}
                        onChange={(e) =>
                          setCategory({ ...category, nameEn: e.target.value })
                        }
                      />{" "}
                    </div>
               

             
                  </div>


                  <div className="grid grid-cols-1 sm:grid-cols-1 gap-4 w-full">
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg font-normal">
                        
                      Description (Ar)
                      </h2>
                   <textarea
                        placeholder="Type here"
                        rows={3}
                        className="textarea textarea-bordered w-full max-w-lg "
                        value={category?.descAr}
                        onChange={(e) =>
                          setCategory({ ...category, descAr: e.target.value })
                        }
                      />{" "}
                    </div>
               

             
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg font-normal">
                        
                      Description (En)
                      </h2>
                      <textarea
                     
                        placeholder="Type here"
                   rows={3}
                        className="textarea textarea-bordered w-full max-w-lg "
                        value={category?.descEn}
                        onChange={(e) =>
                          setCategory({ ...category, descEn: e.target.value })
                        }
                      />{" "}
                    </div>
               

             
                  </div>

                  
                  <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg font-normal">
                        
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

           
          </div>
          <div className="divider "></div>

          <section className="flex flex-col w-full">

<div className="flex w-full  justify-between my-5">
<h2 className="font-bold">Sub Categories</h2>
  <button onClick={()=>{setOpenSubcategry(!openSubcategry)} }className="btn btn-xs btn-primary rounded-none"><FaPlus></FaPlus> </button>
  </div>           

 

   
				
        <div className="overflow-x-auto card bg-white">
          <table className="table ">
            <thead>
              <tr >
                <th> Title</th>
         
         
             
                <th> # </th>

              </tr>
              </thead>
            <tbody>
            {subList.map((item: any,index:any) => (

<tr  key={index}>


<td>
{item.nameEn} - {item.nameAr}
</td>	
<td className=" flex space-x-1">
  <Link    href={'/panel/sub-categories/'+item._id}
  className='link-primary'><FaList></FaList></Link>


  <a href='#'  onClick={()=>{
 
 setSubCategory(item);
 setOpenSubcategryUpdate(true);
 
 
 }} className='link-primary'><FaEdit></FaEdit></a>
  <button onClick={()=>{

   
    Swal.fire({
      title: 'Are you sure?',
      text: 'You will not be able to recover this item!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'No, keep it'
    }).then(async (result) => {
      if (result.isConfirmed) {

   
      try {
        try {
          console.log(    {"_id": item._id,"data": {...item,isActive:false}})
          const response = await axios.put(
            "https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/subcategory",
            {"_id": item._id,"data": {...item,isActive:false}},   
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
            console.log(subList);
            console.log(subList.length);

            setSubList(subList.filter((sub: any) => sub._id !== item._id));
            console.log(subList);
            console.log(subList.length);
            
            Swal.fire({
              
              title: "Success",
              text: "Item created successfully",
              icon: "success",
              confirmButtonText: "Ok",
            }).then((result) => {
              if (result.isConfirmed) {

  // setOpenSubcategry(false);      
  // setOpenSubcategryUpdate(false);    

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

        Swal.fire(
          'Deleted!',
          'Your item has been deleted.',
          'success'
        )
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        Swal.fire(
          
          'Cancelled',
          ' ',
          'error'
        )
      }
    }
    );
  }}


    

   className='link-primary'><FaTrashAlt></FaTrashAlt></button>
</td>

{/* <td><a href='/panel/myusers/irem'> <FaEllipsisV></FaEllipsisV> </a></td> */}

</tr> 

          
                 ))}
            {/* <tr>
                <td> <div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-8">
  <span>SY</span>
</div>
</div> İrem Nur</div></td>
                <td>Erenel</td>
                <td>
                eiremnur28@gmail.com
                </td>
                <td><a href='/panel/myusers/irem' className='link-primary   underline'> Detaylar</a> </td>

<td><a href='/panel/myusers/irem'> <FaEllipsisV></FaEllipsisV> </a></td>

              </tr> */}
            
            </tbody>
          </table>
        </div>
  
            
    </section>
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

            {openSubcategry && (
          <dialog id="my_modal_1" className="modal" open>
            <div className="modal-box  ">
              <div className=" ">
                <div className="flex flex-row w-full   justify-between   ">
                  <div>
                    <h2 className="card-title">
                      <a className="link-hover link text-xl">
                      Add new Sub-category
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
                      <h2 className="card-title text-lg font-normal">
                        
                      Title (Ar)
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg "
                        value={newSubCategory?.nameAr}
                        onChange={(e) =>
                          setNewSubCategory({ ...newSubCategory, nameAr: e.target.value })
                        }
                      />{" "}
                    </div>
               

             
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg font-normal">
                        
                      Title (En)
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={newSubCategory?.nameEn}
                        onChange={(e) =>
                          setNewSubCategory({ ...newSubCategory, nameEn: e.target.value })
                        }
                      />{" "}
                    </div>
               

             
                  </div>


                  
                  <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg font-normal">
                        
                        Images
                      </h2>
                      <input
                        type="file"
                        disabled={loading}
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        onChange={handleImageChangeSubcatgoy}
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
                        onChange={handleHoverImageChangeSubcategory}
                      />{" "}
                    </div>

                 
                  </div>



                  <div className="flex  w-full justify-between space-x-2 ">
                  <div className="w-full">
               <button
                onClick={() => setOpenSubcategry(false)}
                className="btn   btn-outline w-full  " disabled={loading}
              >
               Cancel
              </button>   </div>  
              <div className="w-full">
              <button
                onClick={() => saveSubCategory()}
                className="btn   btn-primary w-full " disabled={loading}
              >
                Save
              </button></div>
            </div>
                </div>
              </div>
            </div> 
            
             
                </div>
              </div>
            </div>
          </dialog>
        )}

{openSubcategryUpdate && (
          <dialog id="my_modal_1" className="modal" open>
            <div className="modal-box  ">
              <div className=" ">
                <div className="flex flex-row w-full   justify-between   ">
                  <div>
                    <h2 className="card-title">
                      <a className="link-hover link text-xl">
                      Add new Sub-category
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
                      <h2 className="card-title text-lg font-normal">
                        
                      Title (Ar)
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg "
                        value={subCategory?.nameAr}
                        onChange={(e) =>
                          setSubCategory({ ...subCategory, nameAr: e.target.value })
                        }
                      />{" "}
                    </div>
               

             
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg font-normal">
                        
                      Title (En)
                      </h2>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        value={subCategory?.nameEn}
                        onChange={(e) =>
                          setSubCategory({ ...subCategory, nameEn: e.target.value })
                        }
                      />{" "}
                    </div>
               

             
                  </div>


                  
                  <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                    <div className="flex-col w-full space-y-2 ">
                      <h2 className="card-title text-lg font-normal">
                        
                        Images
                      </h2>
                      <input
                        type="file"
                        disabled={loading}
                        placeholder="Type here"
                        className="input input-bordered w-full max-w-lg"
                        onChange={handleImageChangeSubcatgoyUpdate}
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
                        onChange={handleHoverImageChangeSubcategoryUpdate}
                      />{" "}
                    </div>

                 
                  </div>



                  <div className="flex  w-full justify-between space-x-2 ">
                  <div className="w-full">
               <button
                onClick={() => setOpenSubcategryUpdate(false)}
                className="btn   btn-outline w-full  " disabled={loading}
              >
               Cancel
              </button>   </div>  
              <div className="w-full">
              <button
                onClick={() => updateSubCategory()}
                className="btn   btn-primary w-full " disabled={loading}
              >
                Save
              </button></div>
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
    </>
  );
};

export default Page;
